/**
 * Two Buttons: the vote counter (Cloudflare Worker, v4)
 *
 *   GET  /api/stats                 { red, blue, total, countries }
 *   POST /api/vote                  { voter_id, choice: "red" | "blue" }
 *   GET  /api/scenario/:id/stats    { cooperate, defect, total }
 *   POST /api/scenario/:id/vote     { voter_id, choice: "cooperate" | "defect" }
 *
 * A vote answers { success | already_voted, choice, stats }.
 *
 * Bindings
 *   STATS  KV namespace, required. Keys: "global", "countries", "voter:{uuid}", "scenario:{id}",
 *          "scenario_voter:{id}:{uuid}".
 *   DB     D1 database, optional. With it votes are counted in a transaction, so two votes at the same moment
 *          never overwrite each other, and the daily limit is far higher than the 1,000 writes of KV. The tables
 *          and the totals collected in KV are moved over by the first request; KV is then only read, to
 *          recognise people who voted earlier.
 *
 * What protects the counter
 *   - reading never writes anything, so page views cannot use up the daily write limit
 *   - limits per IP address are kept in the memory of the Worker only, the address is never stored
 *   - a vote needs a known origin, a UUID v4, an allowed answer and a body of at most 1 KB
 *   - one vote per voter id, also when the same id is sent twice at once
 *
 * Tests: node --test test/worker.test.mjs
 */

// Add a staging address here if you need one.
const ALLOWED_ORIGINS = [
  "https://gamestheory.org",
  "https://www.gamestheory.org",
  "https://twobuttons.gamestheory.org",
];

const MAIN = "main";
const POLLS = { [MAIN]: ["red", "blue"] };
for (const id of ["strike", "shelter", "boycott", "whistleblower", "evacuation", "fishery", "donor", "blacklist", "climate", "uprising"]) {
  POLLS[id] = ["cooperate", "defect"];
}

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const COUNTRY = /^[A-Z]{2}$/; // ISO code from Cloudflare, "XX" = unknown
const MAX_COUNTRIES = 250;
const MAX_BODY = 1024; // bytes; a real vote has about 80

// Requests per IP address and minute. Scenario votes have their own, higher limit: there are ten of them.
const LIMITS = { stats: 600, vote: 5, scenario: 20 };
const WINDOW = 60_000;

const STATS_TTL = 60_000; // how long the totals are served from memory
const WRITTEN_TTL = 5 * 60_000; // how long our own newest totals count, KV may show older ones for a while
const VOTER_TTL = 10 * 60_000; // how long a fresh vote is remembered
const SAVING_TTL = 10_000; // how long a vote that is just being saved blocks a second one

// ─── Memory of this Worker instance ──────────────────────────────────────
// Cloudflare may run several instances and stop them at any time. Nothing here has to survive: these are only
// limits, a short cache and the newest totals this instance has written. Requests never wait for each other.
const memory = { hits: new Map(), stats: new Map(), voters: new Map(), written: new Map(), tablesReady: false };

/** Drops the oldest entries: those out of date, and more when the Map has grown too big. */
function tidy(map, now, max = 5000) {
  for (const [key, entry] of map) {
    if (entry.until > now && map.size <= max) break;
    map.delete(key);
  }
}

/** An IPv4 address, or the /64 network of an IPv6 one: a single connection has billions of those addresses. */
function network(ip) {
  if (!ip.includes(":")) return ip;
  const [left, right] = ip.split("::").map((part) => (part ? part.split(":") : []));
  const zeros = right ? Array(Math.max(0, 8 - left.length - right.length)).fill("0") : [];
  return [...left, ...zeros, ...(right || [])].slice(0, 4).join(":");
}

/** Seconds to wait when the address has used up its limit, otherwise 0. */
function overLimit(request, kind) {
  const now = Date.now();
  const key = kind + ":" + network(request.headers.get("cf-connecting-ip") || "unknown");
  let entry = memory.hits.get(key);
  if (!entry || entry.until <= now) {
    entry = { count: 0, until: now + WINDOW };
    memory.hits.delete(key);
    memory.hits.set(key, entry);
    tidy(memory.hits, now);
  }
  entry.count += 1;
  return entry.count > LIMITS[kind] ? Math.max(1, Math.ceil((entry.until - now) / 1000)) : 0;
}

// ─── Totals ──────────────────────────────────────────────────────────────

const count = (value) => (Number.isFinite(value) && value > 0 ? Math.floor(value) : 0);

/** { red, blue, total } or { cooperate, defect, total }, whatever is stored. */
function clean(poll, data) {
  const [a, b] = POLLS[poll];
  const out = { [a]: count(data?.[a]), [b]: count(data?.[b]) };
  out.total = Math.max(count(data?.total), out[a] + out[b]);
  return out;
}

function cleanCountries(data) {
  const out = {};
  for (const [code, value] of Object.entries(data || {})) if (COUNTRY.test(code)) out[code] = clean(MAIN, value);
  return out;
}

/** Totals only grow, so of two copies the bigger one is newer. */
const newer = (a, b) => (!b || (a && a.total >= b.total) ? a : b);

const plusOne = (stats, choice) => ({ ...stats, [choice]: stats[choice] + 1, total: stats.total + 1 });

// ─── Storage: KV ─────────────────────────────────────────────────────────

const voterKey = (poll, voter) => (poll === MAIN ? `voter:${voter}` : `scenario_voter:${poll}:${voter}`);
const totalsKey = (poll) => (poll === MAIN ? "global" : `scenario:${poll}`);
const readJson = (env, key) => env.STATS.get(key, { type: "json" });

/**
 * Writes the newest totals. KV takes one write per second to one key; when it refuses, wait and try again, unless
 * another request of this instance has saved totals with this vote in them in the meantime.
 */
async function save(env, poll, key, total, pick) {
  for (let attempt = 1; ; attempt += 1) {
    const { stats, saved } = memory.written.get(poll);
    if (saved[key] >= total) return;
    try {
      await env.STATS.put(key, JSON.stringify(pick(stats)));
      saved[key] = Math.max(saved[key] || 0, stats.total);
      return;
    } catch (error) {
      if (attempt === 4) throw error;
      await new Promise((done) => setTimeout(done, 1000 + Math.random() * 600));
    }
  }
}

const kv = {
  /** What KV shows, joined with what this instance has written a moment ago. */
  merge(poll, stats, countries) {
    const entry = memory.written.get(poll);
    const mine = entry && entry.until > Date.now() ? entry.stats : null;
    if (poll !== MAIN) return newer(mine, stats);
    const joined = { ...countries };
    for (const [code, value] of Object.entries(mine?.countries || {})) joined[code] = newer(value, joined[code]);
    return { ...newer(mine, stats), countries: joined };
  },

  async load(env, poll) {
    const [stats, countries] = await Promise.all([readJson(env, totalsKey(poll)), poll === MAIN ? readJson(env, "countries") : null]);
    return [clean(poll, stats), cleanCountries(countries)];
  },

  async read(env, poll) {
    return kv.merge(poll, ...(await kv.load(env, poll)));
  },

  async voted(env, poll, voter) {
    const choice = await env.STATS.get(voterKey(poll, voter));
    return POLLS[poll].includes(choice) ? choice : null;
  },

  async vote(env, poll, voter, choice, country) {
    const loaded = await kv.load(env, poll);
    await env.STATS.put(voterKey(poll, voter), choice);
    // No "await" from here until the new totals are in memory: votes handled by this instance at the same time
    // are added one after another and every write sends the newest totals.
    let stats = plusOne(kv.merge(poll, ...loaded), choice);
    if (poll === MAIN) {
      const known = stats.countries;
      if (!known[country] && Object.keys(known).length >= MAX_COUNTRIES) country = "XX";
      stats = { ...stats, countries: { ...known, [country]: plusOne(known[country] || clean(MAIN, null), choice) } };
    }
    memory.written.set(poll, { stats, saved: memory.written.get(poll)?.saved || {}, until: Date.now() + WRITTEN_TTL });
    await Promise.all([
      save(env, poll, totalsKey(poll), stats.total, ({ countries: _, ...totals }) => totals),
      poll === MAIN && save(env, poll, "countries", stats.total, ({ countries }) => countries),
    ]);
    return { stats };
  },
};

// ─── Storage: D1 ─────────────────────────────────────────────────────────
// totals: one row per poll, country and answer. Scenario votes have no country (""), and neither have the votes
// from before countries were counted.

const TABLES = [
  "CREATE TABLE IF NOT EXISTS votes (poll TEXT NOT NULL, voter TEXT NOT NULL, choice TEXT NOT NULL, token TEXT NOT NULL, PRIMARY KEY (poll, voter)) WITHOUT ROWID",
  "CREATE TABLE IF NOT EXISTS totals (poll TEXT NOT NULL, country TEXT NOT NULL, choice TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (poll, country, choice)) WITHOUT ROWID",
];
const READ = "SELECT country, choice, n FROM totals WHERE poll = ?1";
const MOVE = "INSERT INTO totals (poll, country, choice, n) SELECT json_extract(value, '$[0]'), json_extract(value, '$[1]'), " +
  "json_extract(value, '$[2]'), json_extract(value, '$[3]') FROM json_each(?1)";

const d1 = {
  /** Tables and the totals from KV, once. The marker row and the totals go in together or not at all. */
  async prepare({ DB, STATS }) {
    if (memory.tablesReady) return;
    await DB.batch(TABLES.map((sql) => DB.prepare(sql)));
    const moved = () => DB.prepare("SELECT n FROM totals WHERE poll = '_moved'").first();
    if (await moved()) {
      memory.tablesReady = true;
      return;
    }
    const rows = [["_moved", "", "", 1]];
    for (const [poll, choices] of Object.entries(POLLS)) {
      const stats = await kv.read({ STATS }, poll);
      for (const choice of choices) {
        let rest = stats[choice];
        for (const [code, value] of Object.entries(stats.countries || {})) {
          if (value[choice]) rows.push([poll, code, choice, value[choice]]);
          rest -= value[choice];
        }
        if (rest > 0) rows.push([poll, "", choice, rest]);
      }
    }
    try {
      await DB.prepare(MOVE).bind(JSON.stringify(rows)).run();
    } catch (error) {
      if (!(await moved())) throw error; // otherwise another request was faster
    }
    memory.tablesReady = true;
  },

  shape(poll, rows) {
    const stats = clean(poll, null);
    const countries = {};
    for (const { country, choice, n } of rows) {
      if (!POLLS[poll].includes(choice)) continue;
      stats[choice] += n;
      stats.total += n;
      if (!country) continue;
      countries[country] ??= clean(MAIN, null);
      countries[country][choice] += n;
      countries[country].total += n;
    }
    return poll === MAIN ? { ...stats, countries } : stats;
  },

  async read(env, poll) {
    await d1.prepare(env);
    return d1.shape(poll, (await env.DB.prepare(READ).bind(poll).all()).results);
  },

  async voted(env, poll, voter) {
    await d1.prepare(env);
    const row = await env.DB.prepare("SELECT choice FROM votes WHERE poll = ?1 AND voter = ?2").bind(poll, voter).first();
    return row ? row.choice : kv.voted(env, poll, voter);
  },

  /** One transaction: the vote, the total (only when this very request has added the vote) and the new totals. */
  async vote(env, poll, voter, choice, country) {
    await d1.prepare(env);
    const token = crypto.randomUUID();
    const [, , saved, totals] = await env.DB.batch([
      env.DB.prepare("INSERT INTO votes (poll, voter, choice, token) VALUES (?1, ?2, ?3, ?4) ON CONFLICT (poll, voter) DO NOTHING").bind(poll, voter, choice, token),
      env.DB.prepare(
        "INSERT INTO totals (poll, country, choice, n) SELECT poll, ?4, choice, 1 FROM votes WHERE poll = ?1 AND voter = ?2 AND token = ?3 " +
        "ON CONFLICT (poll, country, choice) DO UPDATE SET n = n + 1"
      ).bind(poll, voter, token, poll === MAIN ? country : ""),
      env.DB.prepare("SELECT choice, token FROM votes WHERE poll = ?1 AND voter = ?2").bind(poll, voter),
      env.DB.prepare(READ).bind(poll),
    ]);
    const row = saved.results[0];
    return { stats: d1.shape(poll, totals.results), earlier: row.token === token ? null : row.choice };
  },
};

// ─── Requests ────────────────────────────────────────────────────────────

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  return {
    ...(ALLOWED_ORIGINS.includes(origin) ? { "Access-Control-Allow-Origin": origin } : {}),
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function json(request, data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders(request),
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
      "Referrer-Policy": "no-referrer",
      "Strict-Transport-Security": "max-age=63072000",
      "X-Robots-Tag": "noindex",
      ...extra,
    },
  });
}

/** Origin, or Referer when a browser leaves Origin out. */
function fromOurSite(request) {
  const origin = request.headers.get("Origin");
  if (origin) return ALLOWED_ORIGINS.includes(origin);
  try {
    return ALLOWED_ORIGINS.includes(new URL(request.headers.get("Referer")).origin);
  } catch {
    return false;
  }
}

/** The body as text, or null when it is longer than a vote can be. Stops reading at the limit. */
async function readBody(request) {
  if (Number(request.headers.get("Content-Length")) > MAX_BODY) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (let size = 0; ;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

async function getStats(request, env, poll) {
  const wait = overLimit(request, "stats");
  if (wait) return json(request, { error: "Rate limit exceeded" }, 429, { "Retry-After": String(wait) });
  const now = Date.now();
  let entry = memory.stats.get(poll);
  if (!entry || entry.until <= now) {
    entry = { data: await (env.DB ? d1 : kv).read(env, poll), until: now + STATS_TTL };
    memory.stats.set(poll, entry);
  }
  return json(request, entry.data);
}

async function postVote(request, env, poll, ctx) {
  if (!fromOurSite(request)) return json(request, { error: "Forbidden origin" }, 403);
  const wait = overLimit(request, poll === MAIN ? "vote" : "scenario");
  if (wait) return json(request, { error: "Rate limit exceeded" }, 429, { "Retry-After": String(wait) });

  const text = await readBody(request);
  if (text === null) return json(request, { error: "Body too large" }, 413);
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return json(request, { error: "Invalid JSON" }, 400);
  }
  const { voter_id: voterId, choice } = body || {};
  if (typeof voterId !== "string" || !UUID_V4.test(voterId)) return json(request, { error: "Invalid voter ID" }, 400);
  if (!POLLS[poll].includes(choice)) return json(request, { error: "Invalid choice" }, 400);

  const store = env.DB ? d1 : kv;
  const now = Date.now();
  const voter = voterId.toLowerCase();
  const key = voterKey(poll, voter);
  const already = (earlier, stats) => {
    memory.voters.set(key, { choice: earlier, saved: true, until: Date.now() + VOTER_TTL });
    return json(request, { already_voted: true, choice: earlier, stats });
  };

  const recent = memory.voters.get(key);
  if (recent && recent.until > now) {
    if (recent.saved) return already(recent.choice, await store.read(env, poll));
    return json(request, { error: "This vote is being saved" }, 429, { "Retry-After": "2" });
  }
  memory.voters.delete(key);
  memory.voters.set(key, { choice, saved: false, until: now + SAVING_TTL });
  tidy(memory.voters, now);

  try {
    const earlier = await store.voted(env, poll, voter);
    if (earlier) return already(earlier, await store.read(env, poll));
    const country = (request.headers.get("cf-ipcountry") || "").toUpperCase();
    const job = store.vote(env, poll, voter, choice, COUNTRY.test(country) ? country : "XX");
    ctx?.waitUntil?.(job.catch(() => {})); // finish counting even when the player closes the page
    const result = await job;
    memory.stats.set(poll, { data: result.stats, until: Date.now() + STATS_TTL });
    if (result.earlier) return already(result.earlier, result.stats);
    memory.voters.set(key, { choice, saved: true, until: Date.now() + VOTER_TTL });
    return json(request, { success: true, choice, stats: result.stats });
  } catch (error) {
    memory.voters.delete(key); // not saved, so the player may try again
    throw error;
  }
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(request) });

    const { pathname } = new URL(request.url);
    const scenario = /^\/api\/scenario\/([^/]+)\/(stats|vote)$/.exec(pathname);
    const [poll, action] = scenario ? [scenario[1], scenario[2]]
      : pathname === "/api/stats" ? [MAIN, "stats"]
      : pathname === "/api/vote" ? [MAIN, "vote"]
      : [];
    if (!action) return json(request, { error: "Not found" }, 404);
    if (!Object.hasOwn(POLLS, poll) || (scenario && poll === MAIN)) return json(request, { error: "Unknown scenario" }, 400);

    const method = action === "stats" ? "GET" : "POST";
    if (request.method !== method) return json(request, { error: "Method not allowed" }, 405, { "Allow": method });

    try {
      return await (action === "stats" ? getStats : postVote)(request, env, poll, ctx);
    } catch (error) {
      console.error(action, poll, error?.message); // no address and no voter id in the log
      return json(request, { error: action === "stats" ? "Stats unavailable" : "Storage unavailable" }, 503);
    }
  },
};
