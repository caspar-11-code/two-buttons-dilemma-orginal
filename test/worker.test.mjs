// Tests of the vote counter on a simulated KV namespace and D1 database. Nothing here touches the real counter.
//   node --test test/worker.test.mjs        (Node 22.13 or newer, no packages)
import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const SITE = "https://twobuttons.gamestheory.org";
const API = "https://counter.example";
let copies = 0;
/** A new copy of the Worker with its own memory, as Cloudflare runs several of them. */
const instance = async () => (await import(`../worker.js?copy=${++copies}`)).default;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

/** KV: one write per second to one key, a daily limit, and an old copy of a key for a moment after a write. */
function makeKV(start = {}, { writes = Infinity, stale = 0 } = {}) {
  const data = new Map(Object.entries(start).map(([key, value]) => [key, typeof value === "string" ? value : JSON.stringify(value)]));
  const last = new Map(), seen = new Map();
  const kv = {
    data, reads: 0, writes: 0, down: false,
    json: (key) => JSON.parse(data.get(key) ?? "null"),
    async get(key, options) {
      kv.reads += 1;
      if (kv.down) throw new Error("KV GET failed: 500");
      const old = seen.get(key);
      const value = old && old.until > Date.now() ? old.value : data.get(key) ?? null;
      if (stale && !(old && old.until > Date.now())) seen.set(key, { value, until: Date.now() + stale });
      await wait(1);
      return options?.type === "json" && value !== null ? JSON.parse(value) : value;
    },
    async put(key, value) {
      await wait(1);
      if (kv.down || kv.writes >= writes) throw new Error("KV PUT failed: 429 Too Many Requests");
      if (Date.now() - (last.get(key) ?? -Infinity) < 1000) throw new Error("KV PUT failed: 429 Too Many Requests");
      last.set(key, Date.now());
      kv.writes += 1;
      data.set(key, value);
    },
  };
  return kv;
}

/** D1 on top of SQLite: batch() is one transaction. */
function makeD1() {
  const db = new DatabaseSync(":memory:");
  const run = ({ sql, values }) => {
    const statement = db.prepare(sql);
    const numbered = Object.fromEntries(values.map((value, i) => [`?${i + 1}`, value]));
    const args = values.length ? [numbered] : [];
    return { success: true, results: /^\s*select/i.test(sql) ? statement.all(...args).map((row) => ({ ...row })) : (statement.run(...args), []) };
  };
  const d1 = {
    db, down: false,
    prepare(sql) {
      const make = (values) => ({
        sql, values,
        bind: (...given) => make(given),
        async all() { await d1.trip(); return run({ sql, values }); },
        async run() { await d1.trip(); return run({ sql, values }); },
        async first() { await d1.trip(); return run({ sql, values }).results[0] ?? null; },
      });
      return make([]);
    },
    async trip() { await wait(1); if (d1.down) throw new Error("D1_ERROR: no such luck"); },
    async batch(list) {
      await d1.trip();
      db.exec("BEGIN");
      try {
        const out = list.map(run);
        db.exec("COMMIT");
        return out;
      } catch (error) {
        db.exec("ROLLBACK");
        throw error;
      }
    },
  };
  return d1;
}

const get = (worker, env, path, headers = {}) => worker.fetch(new Request(API + path, { headers: { "cf-connecting-ip": "192.0.2.1", ...headers } }), env);
let address = 0;
/** Every vote comes from its own address unless the test says otherwise. */
const post = (worker, env, path, body, headers = {}) => worker.fetch(new Request(API + path, {
  method: "POST", duplex: "half",
  body: typeof body === "object" && !(body instanceof ReadableStream) ? JSON.stringify(body) : body,
  headers: { Origin: SITE, "Content-Type": "application/json", "cf-ipcountry": "PL", "cf-connecting-ip": `198.51.${(address >> 8) & 255}.${address++ & 255}`, ...headers },
}), env);
const vote = (choice, voter_id = randomUUID()) => ({ voter_id, choice });
const quiet = async (work) => { const log = console.error; console.error = () => {}; try { return await work(); } finally { console.error = log; } };

const OLD = {
  global: { red: 60, blue: 50, total: 110 },
  countries: { PL: { red: 40, blue: 30, total: 70 }, DE: { red: 15, blue: 20, total: 35 } }, // 5 red votes are older than the countries
  "scenario:strike": { cooperate: 7, defect: 3, total: 10 },
};
const STORES = { KV: () => ({ STATS: makeKV(OLD) }), D1: () => ({ STATS: makeKV(OLD), DB: makeD1() }) };

for (const [name, make] of Object.entries(STORES)) {
  test(`${name}: the answers of the counter`, async () => {
    const env = make(), worker = await instance();
    const stats = await get(worker, env, "/api/stats?t=1");
    assert.equal(stats.status, 200);
    assert.deepEqual(await stats.json(), { ...OLD.global, countries: OLD.countries });
    assert.deepEqual(await (await get(worker, env, "/api/scenario/strike/stats?t=1")).json(), OLD["scenario:strike"]);
    assert.deepEqual(await (await get(worker, env, "/api/scenario/climate/stats")).json(), { cooperate: 0, defect: 0, total: 0 });

    const mine = vote("blue");
    const first = await (await post(worker, env, "/api/vote", mine)).json();
    const after = { red: 60, blue: 51, total: 111, countries: { ...OLD.countries, PL: { red: 40, blue: 31, total: 71 } } };
    assert.deepEqual(first, { success: true, choice: "blue", stats: after });
    // the second vote of the same person, also with another answer or with capital letters in the id
    for (const again of [mine, { ...mine, choice: "red" }, { ...mine, voter_id: mine.voter_id.toUpperCase() }]) {
      assert.deepEqual(await (await post(worker, env, "/api/vote", again)).json(), { already_voted: true, choice: "blue", stats: after });
    }
    assert.deepEqual(await (await get(worker, env, "/api/stats")).json(), after);

    const answer = await (await post(worker, env, "/api/scenario/strike/vote", vote("defect", mine.voter_id))).json();
    assert.deepEqual(answer, { success: true, choice: "defect", stats: { cooperate: 7, defect: 4, total: 11 } });
    // a country seen for the first time, and one that Cloudflare does not know
    const de = await (await post(worker, env, "/api/vote", vote("red"), { "cf-ipcountry": "fr" })).json();
    assert.deepEqual(de.stats.countries.FR, { red: 1, blue: 0, total: 1 });
    const xx = await (await post(worker, env, "/api/vote", vote("red"), { "cf-ipcountry": "T1" })).json();
    assert.deepEqual(xx.stats.countries.XX, { red: 1, blue: 0, total: 1 });
    assert.equal(xx.stats.total, 113);
  });

  test(`${name}: people who voted before the update are recognised`, async () => {
    const env = make(), worker = await instance(), id = randomUUID();
    env.STATS.data.set(`voter:${id}`, "red");
    env.STATS.data.set(`scenario_voter:strike:${id}`, "cooperate");
    const main = await (await post(worker, env, "/api/vote", vote("blue", id))).json();
    assert.deepEqual([main.already_voted, main.choice, main.stats.total], [true, "red", 110]);
    const scenario = await (await post(worker, env, "/api/scenario/strike/vote", vote("defect", id))).json();
    assert.deepEqual([scenario.already_voted, scenario.choice, scenario.stats.total], [true, "cooperate", 10]);
  });

  test(`${name}: one id sent ten times at once counts once`, async () => {
    const env = make(), worker = await instance(), same = vote("blue");
    const codes = await Promise.all(Array.from({ length: 10 }, async () => (await post(worker, env, "/api/vote", same)).status));
    assert.deepEqual(codes.toSorted(), [200, ...Array(9).fill(429)]);
    const stats = await (await post(worker, env, "/api/vote", same)).json();
    assert.deepEqual([stats.already_voted, stats.stats.total, stats.stats.blue], [true, 111, 51]);
  });

  test(`${name}: thirty people at the same moment, nobody is lost`, async () => {
    const env = make(), worker = await instance();
    const all = await Promise.all(Array.from({ length: 30 }, async (_, i) => (await post(worker, env, "/api/vote", vote(i % 3 ? "red" : "blue"))).json()));
    assert.ok(all.every((answer) => answer.success));
    const fresh = await (await get(await instance(), env, "/api/stats")).json(); // another copy sees only what was stored
    assert.deepEqual([fresh.red, fresh.blue, fresh.total, fresh.countries.PL.total], [80, 60, 140, 100]);
  });

  test(`${name}: reading writes nothing`, async () => {
    const env = make(), worker = await instance();
    await get(worker, env, "/api/stats");
    const before = [env.STATS.writes, env.STATS.reads];
    for (let i = 0; i < 300; i += 1) await get(worker, env, "/api/stats?t=" + i, { "cf-connecting-ip": `203.0.113.${i % 250}` });
    assert.deepEqual([env.STATS.writes, env.STATS.reads], before);
    assert.equal(before[0], 0);
  });

  test(`${name}: a broken storage answers 503 and the vote can be repeated`, async () => {
    const env = make(), worker = await instance(), mine = vote("red");
    const store = env.DB || env.STATS;
    store.down = true;
    await quiet(async () => {
      assert.equal((await get(worker, env, "/api/stats")).status, 503);
      assert.equal((await post(worker, env, "/api/vote", mine)).status, 503);
    });
    store.down = false;
    const answer = await (await post(worker, env, "/api/vote", mine)).json();
    assert.deepEqual([answer.success, answer.stats.total], [true, 111]);
  });
}

test("KV: an old copy of the totals does not take votes back", async () => {
  const env = { STATS: makeKV(OLD, { stale: 60_000 }) }, worker = await instance();
  for (let i = 1; i <= 3; i += 1) {
    const answer = await (await post(worker, env, "/api/vote", vote("blue"))).json();
    assert.equal(answer.stats.total, 110 + i);
  }
  assert.equal(env.STATS.json("global").total, 113);
  assert.deepEqual(Object.keys(env.STATS.json("global")).toSorted(), ["blue", "red", "total"]);
});

test("KV: the daily write limit answers 503, reading still works", async () => {
  const env = { STATS: makeKV(OLD, { writes: 0 }) }, worker = await instance();
  await quiet(async () => assert.equal((await post(worker, env, "/api/vote", vote("blue"))).status, 503));
  assert.equal((await get(worker, env, "/api/stats")).status, 200);
});

test("D1: the totals move over once, also when several copies start together", async () => {
  const env = STORES.D1();
  const copies = await Promise.all(Array.from({ length: 5 }, instance));
  const all = await Promise.all(copies.flatMap((worker) => ["/api/stats", "/api/scenario/strike/stats"].map(async (path) => (await get(worker, env, path)).json())));
  for (let i = 0; i < all.length; i += 2) assert.deepEqual([all[i], all[i + 1]], [{ ...OLD.global, countries: OLD.countries }, OLD["scenario:strike"]]);
  assert.equal(env.STATS.writes, 0);
  // KV changes afterwards do not matter any more
  env.STATS.data.set("global", JSON.stringify({ red: 1, blue: 1, total: 2 }));
  assert.equal((await (await get(await instance(), env, "/api/stats")).json()).total, 110);
});

test("D1: votes through many copies at once are exact, one person counts once", async () => {
  const env = STORES.D1();
  const copies = await Promise.all(Array.from({ length: 6 }, instance));
  const people = Array.from({ length: 60 }, () => vote("blue"));
  const answers = await Promise.all(people.flatMap((person) => [0, 1].map(async (n) => (await post(copies[(people.indexOf(person) + n) % 6], env, "/api/vote", person)).json())));
  assert.equal(answers.filter((answer) => answer.success).length, 60);
  assert.equal(answers.filter((answer) => answer.already_voted).length, 60);
  assert.deepEqual((({ red, blue, total }) => [red, blue, total])(await (await get(await instance(), env, "/api/stats")).json()), [60, 110, 170]);
  assert.equal(env.STATS.writes, 0);
});

test("limits per address and minute", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_800_000_000_000 });
  const env = { STATS: makeKV(OLD) }, worker = await instance();
  const from = async (ip, path = "/api/vote", choice = "blue") => { t.mock.timers.tick(1500); return post(worker, env, path, vote(choice), { "cf-connecting-ip": ip }); };
  for (let i = 0; i < 5; i += 1) assert.equal((await from("192.0.2.7")).status, 200);
  const sixth = await from("192.0.2.7");
  assert.equal(sixth.status, 429);
  assert.ok(Number(sixth.headers.get("Retry-After")) > 0 && Number(sixth.headers.get("Retry-After")) <= 60);
  assert.equal((await from("192.0.2.8")).status, 200);
  assert.equal((await from("192.0.2.7", "/api/scenario/strike/vote", "defect")).status, 200); // its own limit
  // one connection has a whole IPv6 network
  for (const ip of ["2001:db8:1:2::1", "2001:db8:1:2::2", "2001:db8:1:2:aaaa::3", "2001:db8:1:2:1:2:3:4", "2001:db8:1:2:ffff:2:3:4"]) assert.equal((await from(ip)).status, 200);
  assert.equal((await from("2001:db8:1:2::9")).status, 429);
  assert.equal((await from("2001:db8:1:3::9")).status, 200);
  t.mock.timers.tick(60_000);
  assert.equal((await from("192.0.2.7")).status, 200);
  assert.ok(![...env.STATS.data].flat().some((text) => /192\.0\.2|2001:db8/.test(text)), "no address in the storage");
});

test("only correct votes from our pages", async () => {
  const env = { STATS: makeKV(OLD) }, worker = await instance(), before = JSON.stringify([...env.STATS.data]);
  const code = async (...args) => (await post(worker, env, ...args)).status;
  assert.equal(await code("/api/vote", vote("blue"), { Origin: "https://example.com" }), 403);
  assert.equal(await code("/api/vote", vote("blue"), { Origin: "https://example.com", Referer: SITE + "/" }), 403);
  assert.equal(await code("/api/vote", vote("blue"), { Origin: "null" }), 403);
  assert.equal(await code("/api/vote", vote("blue"), { Origin: "" }), 403);
  assert.equal(await code("/api/vote", vote("blue"), { Origin: "", Referer: "https://twobuttons.gamestheory.org.example.com/" }), 403);
  for (const body of ["", "{", "null", "[]", "7", '"x"']) assert.equal(await code("/api/vote", body), 400, body);
  for (const body of [vote("green"), vote("cooperate"), vote("toString"), vote(["red"]), { choice: "red" }, vote("red", "abc"), vote("red", "../global"),
    vote("red", randomUUID() + "\n"), vote("red", 5), vote("red", { length: 36 }), vote("red", "00000000-0000-1000-8000-000000000000")]) {
    assert.equal(await code("/api/vote", body), 400, JSON.stringify(body));
  }
  assert.equal(await code("/api/scenario/strike/vote", vote("red")), 400);
  for (const id of ["main", "global", "constructor", "__proto__", "toString", "STRIKE", "a%2Fb", "strike%00"]) {
    assert.equal(await code(`/api/scenario/${id}/vote`, vote("cooperate")), 400, id);
    assert.equal((await get(worker, env, `/api/scenario/${id}/stats`)).status, 400, id);
  }
  // too long: with the length given and without it
  assert.equal(await code("/api/vote", { ...vote("red"), more: "x".repeat(2000) }), 413);
  let sent = 0;
  const endless = new ReadableStream({ pull(controller) { sent += 1; controller.enqueue(new TextEncoder().encode(" ".repeat(500))); } });
  assert.equal(await code("/api/vote", endless), 413);
  assert.ok(sent < 10, "stops reading at the limit");
  assert.equal(JSON.stringify([...env.STATS.data]), before);
  const referer = await (await post(worker, env, "/api/vote", vote("red"), { Origin: "", Referer: SITE + "/?lang=pl" })).json();
  assert.equal(referer.success, true);
});

test("paths, methods and headers", async () => {
  const env = { STATS: makeKV(OLD) }, worker = await instance();
  const call = (path, options) => worker.fetch(new Request(API + path, options), env);
  for (const path of ["/", "/api", "/api/stats/", "/api/scenario/strike", "/api/scenario/strike/stats/x", "/api/voter"]) assert.equal((await call(path)).status, 404, path);
  for (const [path, method, allow] of [["/api/stats", "POST", "GET"], ["/api/stats", "DELETE", "GET"], ["/api/vote", "GET", "POST"], ["/api/scenario/strike/vote", "PUT", "POST"]]) {
    const answer = await call(path, { method });
    assert.deepEqual([answer.status, answer.headers.get("Allow")], [405, allow]);
  }
  for (const [origin, expected] of [[SITE, SITE], ["https://gamestheory.org", "https://gamestheory.org"], ["https://example.com", null], ["null", null]]) {
    for (const answer of [await call("/api/stats", { headers: { Origin: origin } }), await call("/api/vote", { method: "OPTIONS", headers: { Origin: origin } })]) {
      assert.equal(answer.headers.get("Access-Control-Allow-Origin"), expected);
      assert.equal(answer.headers.get("Vary"), "Origin");
    }
  }
  const { headers } = await call("/api/stats");
  assert.deepEqual(["Content-Type", "Cache-Control", "X-Content-Type-Options"].map((name) => headers.get(name)), ["application/json", "no-store", "nosniff"]);
});
