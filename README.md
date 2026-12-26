# Two Buttons · Dwa Przyciski · Deux Boutons

**An interactive moral dilemma · A test of who you become when no one is watching.**

[![Two buttons, one choice: if more than half of humanity picks blue, everyone lives; if not, only red lives](og-image.png)](https://twobuttons.gamestheory.org)

🌐 Live: [twobuttons.gamestheory.org](https://twobuttons.gamestheory.org)
🌍 EN · PL · FR (auto-detect, manual override, `?lang=` URL param)

---

## What is this?

You have two buttons. Red and blue. So does every other person on Earth.

- If **more than 50%** of humanity picks blue → everyone lives.
- If **50% or fewer** pick blue → everyone who picked blue dies. Reds survive.
- If **everyone** picks red → everyone lives.

Red is the safe choice. Blue is an act of trust.

The game records your **first click** as a real vote in a global counter. After that, every play runs only as a simulation that reveals one new question challenging your choice. Sixteen questions, seven personality archetypes, a world map of cooperation, six in-depth essays, and ten real-world scenarios – all tools to make you sit with the uncomfortable gap between **what you'd say you'd choose** and **what you actually do when no one is watching**.

This is not a game. This is the structure of climate cooperation, vaccinations, taxes, and every collective action problem in human history.

---

## Features

### 🎮 Core gameplay
- **Two-button moral dilemma** with persistent global vote counter
- **One vote per device** (anonymous random UUID v4 in localStorage)
- **16 unlockable questions** that challenge your choice – eight challenge red, eight challenge blue, revealed one per play
- **Real-time global statistics**: total votes, red %, blue %
- **The world as 100 people**: the live result is a crowd of one hundred little people with a line at 50%, so you can see how much blue is missing
- **The outcome of every round** is drawn the same way, with you marked in the crowd

### 🌍 Geography
- **Live world map** colored by per-country cooperation rates (uses Cloudflare's `cf-ipcountry` header)
- **Top 5 most cooperative / most self-interested** country rankings
- Each country is a circle: colour shows which side leads, size shows how many people voted; hover or tap for details

### 👤 Personality typing
- **7 moral archetypes** unlocked after 5 rounds (Calculator, Pragmatist, Hesitant, Believer, Martyr, Performer, Observer)
- Each archetype includes name, tagline, provocative quote, 3-paragraph description
- **Shareable image generation**: 1200×630 PNG with personality data, perfect for social media
- "Copy result" for direct text sharing
- Polish version uses correct **instrumental case** ("Jestem Kalkulatorem")
- French version uses correct masculine articles ("Je suis le Calculateur")

### 📚 Six essays · "Deeper"
Long-form content unlocked after completing all 16 questions and casting a vote (or via "skip the game" option after voting). Each ~3 min read with sources:

1. **Kant vs Mill**: deontological vs utilitarian ethics
2. **Schelling and the focal point**: game theory · why red feels "obvious"
3. **Climate, vaccines, taxes**: your choice returns, every day
4. **Why Switzerland works**: institutions over strong leaders
5. **The Warsaw Uprising and calculation**: when blue is the only choice
6. **When "the collective" kills**: Mao, Pol Pot, Stalin · the dark side of forced blue

Each essay deliberately uncomfortable for a different ideological side.

### 🎯 Ten real-world scenarios · "Choice Summary"
Concrete coordination dilemmas with the same threshold structure as the core game, but in situations players can recognize. Each tracks how the world votes per scenario, with four context-dependent interpretations of your result (cooperate/defect × threshold met/missed):

1. **The strike**: workplace · 60% threshold
2. **The evacuation**: hurricane warning · 65%
3. **The shelter**: nuclear shelter · 30% (inverted: 30% must leave so the rest survive)
4. **The boycott**: labor abuses · 35%
5. **The whistleblower**: corporate fraud · 58%
6. **The bone marrow registry**: public health · 50%
7. **The shared fishery**: commons collapse · 70%
8. **The blacklist**: sexual harassment claim · 50%
9. **The climate strike**: emissions reduction · 50%
10. **The uprising**: occupied city · 50%

Each one has its own drawn scene (blue figures cooperate, red ones look after themselves). The start screen shows all ten: the next open question on a large card, the others as picture tiles with your answers.

After answering scenarios, the **Choice Summary** view shows:
- Your cooperation pattern (X of Y answered)
- All ten scenarios as icons (blue: cooperated, red: defected, grey: not answered yet)
- Your cooperation next to the world's, counted over the same situations
- **Top 3 ranking** where you stood out for cooperation (chose cooperate while most defected)
- **Top 3 ranking** where you stood out for self-interest (chose defect while most cooperated)
- Available progressively from the first answer, not just at the end

### 🎵 Sound design
Web Audio API (no external files):
- Distinct click tones for red (low) vs blue (high)
- Death sound when blue loses (descending drone)
- Triumph chord when blue wins (ascending C-E-G)
- Heavy tone when red wins
- Toggle in top bar, persisted in localStorage, ON by default

### 🎨 Look
- **Dark and light theme** (one tile at the top; the choice is remembered)
- Two big arcade buttons, own icons and map, system fonts: nothing is loaded from other sites
- Works from 320 px phones to wide screens; the browser's Back button moves between screens
- **Quick replay** right under the result and a **share button** (the phone's own share sheet, a copied link on a computer)
- **Animated favicon** alternating red/blue every second
- **Provocative threshold question** appearing every other game ("What % would you need before pressing blue?")

### 🥚 Easter eggs
Three hidden discoveries, one-time only:
- **10× red streak** → "Why are you still playing if you already know the answer?"
- **Both buttons in <250ms** → Hidden question #17 about refusing to choose
- **3:33 AM local time** → Hidden question #18 about who you become when even your performance has gone quiet

### 🌐 Internationalisation
- Full **English**, **Polish**, and **French** translations (each ~210 keys)
- Browser language auto-detection; a manual choice is remembered
- URL parameter support (`?lang=pl`, `?lang=fr`, `?lang=en`)
- Localised share text, image generation, SEO meta tags
- Sub-screens (questions, essays, scenarios, signature) re-render on language switch

### 🛡️ Privacy & security
- **No analytics, no third-party trackers, no advertising**
- Anonymous random UUID v4 in localStorage (one vote per device)
- Cloudflare-detected country code only, no precise location; the IP address is kept for about a minute, only in the rate limiter
- Cookie banner on first visit, full privacy policy modal in footer
- GDPR/RODO compliant
- **Hardened Cloudflare Worker:**
  - Restricted CORS (only gamestheory.org)
  - Origin/Referer validation on POST
  - Strict UUID v4 regex validation
  - Rate limiting in memory, per minute and address: 5 votes, 20 scenario votes, 600 reads; no address is ever stored
  - One vote per ID, also when it is sent twice at once; the body of a vote has at most 1 KB
  - Reading the results never writes anything, so page views cannot use up the daily write limit
  - Country code validation (ISO 3166-1 alpha-2)
- **Hardened response headers** (`_headers` file):
  - Content Security Policy: scripts and style sheets from the site's own files only, no inline code
  - HSTS (2 years)
  - X-Frame-Options DENY
  - Cross-Origin-Opener-Policy / Resource-Policy
  - Permissions-Policy locking down geolocation, camera, microphone, payment, USB
- **`.well-known/security.txt`** (RFC 9116) for vulnerability disclosure

### ❓ Help system
- `?` button in top bar opens guide explaining all features
- Sections covering rules, voting, unlocks, map, profile, sound, languages, privacy, tips
- Localised in EN, PL, and FR

---

## Architecture

### Frontend
**Static files**: no build step, no framework, no dependencies.
- `index.html`: the markup; `styles.css`: the CSS (design tokens, dark and light theme, system fonts)
- `app.js`: every text and the whole game in plain JavaScript; `theme.js`: the saved theme, before the first paint
- After a change of a script or of `styles.css` raise its `?v=` number in `index.html` (browsers keep the files for a few hours)
- Buttons only name an action (`data-act="playAgain"`), one listener in `app.js` runs it; inline handlers would be blocked by the CSP
- SVG drawings: buttons, crowd, icons, dotted world map with 199 countries
- Canvas API for shareable images
- Web Audio API for procedural sound

Hosted on **Cloudflare** (a Worker with static files, settings in `wrangler.jsonc`) with auto-deploy from GitHub.

### Backend
**Cloudflare Worker** (`worker.js`) + KV namespace (`STATS`), optionally with a D1 database (`DB`):

```
GET  /api/stats                     → { red, blue, total, countries }
POST /api/vote                      → { voter_id, choice }
GET  /api/scenario/:id/stats        → { cooperate, defect, total }
POST /api/scenario/:id/vote         → { voter_id, choice }
```

KV keys:
- `global` → `{ red, blue, total }`
- `countries` → `{ "US": {red,blue,total}, "PL": {...}, ... }`
- `voter:{uuid}` → `"red"` | `"blue"`
- `scenario:{id}` → `{ cooperate, defect, total }`
- `scenario_voter:{id}:{uuid}` → `"cooperate"` | `"defect"`

Country detection via `cf-ipcountry` header (Cloudflare-trusted, can't be spoofed by client).

**KV or D1?** KV alone is enough for a small game. It has no transactions and takes 1,000 writes a day on the free plan (three per vote), so two votes in the same second in two places of the world can overwrite each other. With a D1 database bound as `DB` every vote is one transaction and the free plan takes about 50,000 votes a day. The first request creates the tables and moves the totals over from KV; KV then stays bound, because it knows who has already voted. Do not remove the `DB` binding later: the votes cast in the meantime are only there. The live site has used D1 since 25 December 2026, with the database kept in the European Union.

Tests on simulated storage, without packages and without touching the real counter: `node --test test/worker.test.mjs` (Node 22.13+).

### License
Made by Kacper (KWH), copyright 2026. **[PolyForm Noncommercial 1.0.0](LICENSE)**: free for any non-commercial use including academic, educational, and personal projects. Every copy you pass on has to come with the license and with the `Required Notice` line that says who made it. Commercial use needs a license from the author: [write to me](https://gamestheory.org/meczydupek/en/#contact) or open an issue here.

---

## Setup (for developers)

1. Fork the repo
2. Put the name of your own project in `wrangler.jsonc` and connect the repo in Cloudflare (Workers & Pages → Create → import a repository): it publishes the whole folder with `_headers`, `404.html` and `.well-known/`
3. Create a Cloudflare Worker, paste `worker.js`, bind a KV namespace as `STATS` and, if you like, a D1 database as `DB` (Worker → Bindings → Add binding)
4. Update `API_BASE` in `app.js`, `connect-src` in `_headers` and `ALLOWED_ORIGINS` in `worker.js` to your domain
5. Optionally seed initial stats in KV (`global` key with `{"red":N,"blue":M,"total":N+M}`)

---

## Sources & inspiration

- **Sally (1995)**: meta-analysis of cooperation rates in prisoner's dilemma experiments (~47% baseline)
- **Darley & Latané (1968)**: bystander effect research
- **Oliner & Oliner (1988)**: *The Altruistic Personality* (Holocaust rescuers)
- **Fehr & Gächter (2000)**: punishment in cooperation games
- **Schelling (1960)**: *The Strategy of Conflict* · focal points
- **Kant (1785)**: *Groundwork of the Metaphysics of Morals*
- **Mill (1863)**: *Utilitarianism*
- **Hardin (1968)**: *The Tragedy of the Commons*
- **Acemoglu & Robinson (2012)**: *Why Nations Fail*
- **Dikötter**: *Mao's Great Famine*
- **Hayek (1944)**: *The Road to Serfdom*

---

## Roadmap

- [x] Three languages (EN, PL, FR)
- [x] Ten real-world scenarios with global statistics
- [x] Choice Summary with statistical comparison and top 3 rankings
- [x] Hardened security (CSP, HSTS, security.txt, rate limiting)
- [ ] More languages (DE, ES, IT)
- [ ] "Last chance" mechanic – allow re-vote once after all questions discovered
- [ ] More essays (extended library)
- [ ] Compare-with-friends mode (shareable comparison URLs)
- [ ] Class/group rooms for educational use
- [ ] More scenarios (potential: vaccine, jury, conscription)

---

## Contact

Personal project. Issues, suggestions, and translations welcome via GitHub issues.

Privacy questions or vote removal requests: open an issue.

---

*If everyone you know is going to die anyway, what matters is the kind of person you choose to be on the way there.*

---
---

# 🇵🇱 Wersja polska

## Dwa Przyciski

**Interaktywny dylemat moralny · Test tego, kim się stajesz, kiedy nikt nie patrzy.**

🌐 Strona: [twobuttons.gamestheory.org](https://twobuttons.gamestheory.org/?lang=pl)
🌍 PL · EN · FR (auto-wykrywanie języka, zmiana ręczna, parametr `?lang=` w URL)

---

## O co chodzi?

Masz dwa przyciski. Czerwony i niebieski. Tak samo każda inna osoba na Ziemi.

- Jeśli **ponad 50%** ludzkości wybierze niebieski → wszyscy żyją.
- Jeśli **50% lub mniej** wybierze niebieski → wszyscy, którzy wybrali niebieski, giną. Czerwoni przeżywają.
- Jeśli **wszyscy** wybiorą czerwony → wszyscy żyją.

Czerwony to bezpieczny wybór. Niebieski to akt zaufania.

Gra zapisuje twój **pierwszy klik** jako prawdziwy głos w globalnym liczniku. Każda kolejna gra to już tylko symulacja, która odsłania jedno nowe pytanie podważające twój wybór. 16 pytań, 7 archetypów osobowości, mapa świata kooperacji, 6 esejów oraz 10 realnych scenariuszy – wszystko po to, żeby cię zmusić do siedzenia w niewygodnej luce między **tym, co byś powiedział, że wybierzesz** a **tym, jak naprawdę działasz, kiedy nikt nie patrzy**.

To nie jest gra. To dokładnie struktura kooperacji klimatycznej, szczepień, podatków i każdego problemu zbiorowego działania w historii ludzkości.

---

## Funkcjonalności

### 🎮 Rdzeń rozgrywki
- **Dylemat dwóch przycisków** z trwałym globalnym licznikiem głosów
- **Jeden głos na urządzenie** (anonimowy losowy UUID v4 w localStorage)
- **16 odblokowywanych pytań** podważających wybór – osiem dla czerwonego, osiem dla niebieskiego
- **Statystyki globalne na żywo**: łączna liczba głosów, % czerwonego, % niebieskiego
- **Świat jako 100 ludzików**: wynik na żywo to tłum stu osób z linią na 50%, więc od razu widać, ile brakuje niebieskiemu
- **Wynik każdej rundy** jest narysowany tak samo, a ty jesteś zaznaczony w tłumie

### 🌍 Geografia
- **Mapa świata na żywo** kolorowana wg poziomu kooperacji w każdym kraju
- **Top 5 najbardziej kooperatywnych / najbardziej egoistycznych** krajów
- Tooltipy z liczbą głosów i % niebieskiego

### 👤 Typ moralny
- **7 archetypów** odblokowanych po 5 rundach (Kalkulator, Pragmatyk, Niezdecydowany, Wierzący, Męczennik, Aktor, Obserwator)
- Każdy: nazwa, krótki opis, prowokacyjny cytat, 3-akapitowy opis
- **Generowanie obrazka do udostępnienia**: 1200×630 PNG idealny do social media
- "Skopiuj wynik" do udostępnienia tekstem
- Polska wersja używa poprawnego **narzędnika** ("Jestem Kalkulatorem")

### 📚 Sześć esejów · "Głębiej"
Długie teksty odblokowane po odkryciu wszystkich 16 pytań i oddaniu głosu. Każdy ~3 minuty czytania, ze źródłami:

1. **Kant kontra Mill**: etyka deontologiczna vs utylitarna
2. **Schelling i punkt skupienia**: teoria gier
3. **Klimat, szczepienia, podatki**: twój wybór wraca codziennie
4. **Dlaczego Szwajcaria działa**: instytucje ponad silnymi przywódcami
5. **Powstanie Warszawskie a kalkulacja**: kiedy niebieski to jedyny wybór
6. **Gdy "kolektyw" zabija**: Mao, Pol Pot, Stalin

Każdy esej celowo niewygodny dla innej strony ideologicznej.

### 🎯 Dziesięć scenariuszy · "Podsumowanie wyborów"
Konkretne dylematy koordynacyjne o tej samej strukturze progowej co główna gra, ale w sytuacjach rozpoznawalnych. Każdy z czterema kontekstowymi interpretacjami wyniku:

1. **Strajk**: praca · próg 60%
2. **Ewakuacja**: ostrzeżenie przed huraganem · 65%
3. **Schron**: schron przeciwatomowy · 30% (odwrócony: 30% musi wyjść, by reszta przeżyła)
4. **Bojkot**: łamanie praw pracowniczych · 35%
5. **Sygnalista**: oszustwo korporacyjne · 58%
6. **Rejestr dawców szpiku**: zdrowie publiczne · 50%
7. **Wspólne łowisko**: wyczerpanie zasobu · 70%
8. **Czarna lista**: molestowanie · 50%
9. **Strajk klimatyczny**: redukcja emisji · 50%
10. **Powstanie**: okupowane miasto · 50%

Każdy ma własną, narysowaną scenę (niebiescy współpracują, czerwoni dbają o siebie). Na ekranie startowym widać wszystkie dziesięć: następne pytanie na dużej karcie, pozostałe jako kafelki z obrazkiem i Twoją odpowiedzią.

Po odpowiedzi widać **Podsumowanie wyborów**:
- Wzorzec kooperacji (X z Y odpowiedzianych)
- Dziesięć ikon scenariuszy (niebieska: kooperacja, czerwona: egoizm, szara: bez odpowiedzi)
- Twoja kooperacja obok kooperacji świata, liczona na tych samych sytuacjach
- **Top 3** sytuacji gdzie wyróżniłeś się kooperacją
- **Top 3** sytuacji gdzie wyróżniłeś się egoizmem
- Dostępne progresywnie od pierwszej odpowiedzi

### 🎵 Dźwięk
Web Audio API (bez plików zewnętrznych). Toggle w pasku górnym, domyślnie WŁĄCZONY.

### 🎨 Wygląd
- **Tryb ciemny i jasny** (jeden kafelek u góry, wybór jest zapamiętywany)
- Dwa duże przyciski arcade, własne ikony i mapa, czcionki systemowe: nic nie jest pobierane z innych stron
- Działa od telefonów 320 px po szerokie ekrany; przycisk „wstecz” przeglądarki przechodzi między ekranami
- **Szybka kolejna runda** pod wynikiem i **przycisk udostępniania** (na telefonie systemowe okno, na komputerze skopiowany link)
- Animowany favicon (czerwone/niebieskie naprzemiennie)
- Pytanie progowe co drugą grę

### 🥚 Easter eggi
- **10× czerwony z rzędu** → ukryta refleksja
- **Oba przyciski w <250ms** → Pytanie #17 o odmowę wybierania
- **3:33 lokalnie** → Pytanie #18 o nocną tożsamość

### 🌐 Internacjonalizacja
- Pełne tłumaczenia **PL, EN, FR** (~210 kluczy każde)
- Auto-detekcja; ręczny wybór jest zapamiętywany
- `?lang=pl` / `?lang=en` / `?lang=fr` w URL
- Podstrony (pytania, eseje, scenariusze) przerenderowują się na zmianę języka

### 🛡️ Prywatność i bezpieczeństwo
- **Bez analityki, bez trackerów stron trzecich, bez reklam**
- Anonimowy losowy UUID v4 w localStorage
- Tylko kod kraju z Cloudflare, bez dokładnej lokalizacji; adres IP zostaje ok. minuty, wyłącznie w ograniczniku liczby żądań
- Banner cookie + pełna polityka prywatności w stopce
- Zgodność z RODO/GDPR
- **Wzmocniony Worker:**
  - Ograniczone CORS (tylko gamestheory.org)
  - Walidacja Origin/Referer na POST
  - Walidacja UUID v4 (regex)
  - Limit żądań w pamięci, na minutę i adres: 5 głosów, 20 odpowiedzi w scenariuszach, 600 odczytów; adres nigdzie nie jest zapisywany
  - Jeden głos na identyfikator, także gdy przyjdzie dwa razy naraz; treść głosu ma najwyżej 1 KB
  - Odczyt wyników niczego nie zapisuje, więc odwiedziny nie zużywają dziennego limitu zapisów
  - Walidacja kodu kraju (ISO 3166-1 alpha-2)
- **Wzmocnione nagłówki HTTP:**
  - CSP (skrypty i arkusze stylów tylko z własnych plików strony, bez kodu w HTML), HSTS (2 lata), X-Frame-Options DENY
  - COOP / Cross-Origin-Resource-Policy
  - Permissions-Policy blokuje geolokację, kamerę, mikrofon, płatności, USB
- **`.well-known/security.txt`** (RFC 9116)

### ❓ System pomocy
Przycisk `?` w pasku górnym otwiera 9-sekcyjny przewodnik. Zlokalizowany w PL/EN/FR.

---

## Architektura

### Frontend
**Statyczne pliki**: bez build stepu, frameworków, bez zależności.
- `index.html`: treść; `styles.css`: CSS (design tokeny, tryb ciemny i jasny, czcionki systemowe)
- `app.js`: wszystkie teksty i cała gra w czystym JavaScripcie; `theme.js`: zapisany motyw, zanim strona się narysuje
- Po zmianie skryptu albo `styles.css` podbij jego numer `?v=` w `index.html`
- Rysunki SVG: przyciski, tłum, ikony, mapa świata z kropek (199 krajów)
- Canvas API dla obrazków do udostępniania
- Web Audio API dla dźwięku

Hostowane na **Cloudflare** (Worker z plikami statycznymi, ustawienia w `wrangler.jsonc`) z auto-deploy z GitHub.

### Backend
**Cloudflare Worker** (`worker.js`) + KV namespace (`STATS`), opcjonalnie z bazą D1 (`DB`):

```
GET  /api/stats                     → { red, blue, total, countries }
POST /api/vote                      → { voter_id, choice }
GET  /api/scenario/:id/stats        → { cooperate, defect, total }
POST /api/scenario/:id/vote         → { voter_id, choice }
```

Klucze KV:
- `global` → `{ red, blue, total }`
- `countries` → `{ "US": {...}, "PL": {...}, ... }`
- `voter:{uuid}` → `"red"` | `"blue"`
- `scenario:{id}` → `{ cooperate, defect, total }`
- `scenario_voter:{id}:{uuid}` → `"cooperate"` | `"defect"`

**KV czy D1?** Samo KV wystarcza małej grze. Nie ma transakcji i przyjmuje na darmowym planie 1000 zapisów dziennie (trzy na głos), więc dwa głosy w tej samej sekundzie w dwóch miejscach świata mogą się nadpisać. Z bazą D1 podpiętą jako `DB` każdy głos to jedna transakcja, a darmowy plan przyjmuje około 50 000 głosów dziennie. Pierwsze żądanie zakłada tabele i przenosi sumy z KV; KV zostaje podpięte, bo wie, kto już głosował. Nie odpinaj potem `DB`: głosy oddane w międzyczasie są tylko tam. Strona działa na D1 od 25 grudnia 2026, z bazą na terenie Unii Europejskiej.

Testy na podstawionej pamięci, bez pakietów i bez dotykania prawdziwego licznika: `node --test test/worker.test.mjs` (Node 22.13+).

### Licencja
Autor: Kacper (KWH), 2026. **[PolyForm Noncommercial 1.0.0](LICENSE)**: bezpłatne dla każdego niekomercyjnego użycia. Do każdej przekazanej kopii trzeba dołączyć licencję i wiersz `Required Notice`, z którego wynika, kto to zrobił. Użycie komercyjne wymaga licencji od autora: [napisz do mnie](https://gamestheory.org/meczydupek/#contact) albo załóż zgłoszenie (issue).

---

## Setup (dla developerów)

1. Sforkuj repo
2. Wpisz nazwę swojego projektu w `wrangler.jsonc` i połącz repo w Cloudflare (Workers & Pages → Create → import repozytorium)
3. Stwórz Cloudflare Worker, wklej `worker.js`, podepnij namespace KV jako `STATS`, a jeśli chcesz, także bazę D1 jako `DB` (Worker → Bindings → Add binding)
4. Zaktualizuj `API_BASE` w `app.js`, `connect-src` w `_headers` i `ALLOWED_ORIGINS` w `worker.js`
5. Opcjonalnie zasil początkowe statystyki w KV

---

## Źródła i inspiracje

Wszystkie te same publikacje co w sekcji EN powyżej.

---

## Roadmapa

- [x] Trzy języki (EN, PL, FR)
- [x] Dziesięć realnych scenariuszy z globalnymi statystykami
- [x] Podsumowanie wyborów z porównaniem statystycznym i Top 3 rankingami
- [x] Wzmocnione bezpieczeństwo (CSP, HSTS, security.txt, rate limiting)
- [ ] Więcej języków (DE, ES, IT)
- [ ] "Ostatnia szansa" – re-vote po odkryciu wszystkich pytań
- [ ] Więcej esejów
- [ ] Compare-with-friends mode
- [ ] Pokoje klasowe/grupowe
- [ ] Więcej scenariuszy

---

## Kontakt

Projekt osobisty. Issue, sugestie i tłumaczenia mile widziane przez issues na GitHub.

---

*Skoro wszyscy, których znasz, i tak umrą, liczy się tylko, jakim człowiekiem zdecydujesz się być po drodze.*

---
---

# 🇫🇷 Version française

## Deux Boutons

**Un dilemme moral interactif · Un test de qui tu deviens quand personne ne regarde.**

🌐 Site : [twobuttons.gamestheory.org](https://twobuttons.gamestheory.org/?lang=fr)
🌍 FR · EN · PL (détection automatique, override manuel, paramètre URL `?lang=`)

---

## De quoi s'agit-il ?

Tu as deux boutons. Rouge et bleu. Comme chaque autre personne sur Terre.

- Si **plus de 50%** de l'humanité choisit bleu → tout le monde survit.
- Si **50% ou moins** choisissent bleu → tous ceux qui ont choisi bleu meurent. Les rouges survivent.
- Si **tout le monde** choisit rouge → tout le monde survit.

Rouge est le choix sûr. Bleu est un acte de confiance.

Le jeu enregistre ton **premier clic** comme un vrai vote dans un compteur global. Chaque partie suivante n'est qu'une simulation qui révèle une nouvelle question. 16 questions, 7 archétypes, une carte mondiale de coopération, 6 essais et 10 scénarios réels – tous des outils pour te faire t'asseoir avec l'écart inconfortable entre **ce que tu dirais que tu choisirais** et **ce que tu fais réellement quand personne ne regarde**.

Ce n'est pas un jeu. C'est la structure de la coopération climatique, des vaccinations, des impôts, et de chaque problème d'action collective.

---

## Fonctionnalités

### 🎮 Cœur du jeu
Mécanique standard avec compteur global persistant, un vote par appareil (UUID v4 anonyme), 16 questions débloquables, statistiques globales en direct.

### 🌍 Géographie
Carte mondiale colorée selon les taux de coopération par pays, classements Top 5 des plus coopératifs / les plus égoïstes.

### 👤 Type moral
Sept archétypes débloqués après 5 rounds, image partageable 1200×630 PNG, version française avec articles corrects ("Je suis le Calculateur").

### 📚 Six essais · « Plus en profondeur »
1. **Kant contre Mill**
2. **Schelling et le point focal**
3. **Climat, vaccins, impôts**
4. **Pourquoi la Suisse fonctionne**
5. **L'Insurrection de Varsovie et le calcul**
6. **Quand « le collectif » tue**

### 🎯 Dix scénarios · « Résumé de tes choix »
Dilemmes de coordination concrets avec la même structure de seuil que le jeu principal :

1. **La grève**: travail · seuil 60%
2. **L'évacuation**: alerte ouragan · 65%
3. **L'abri**: abri antinucléaire · 30% (inversé)
4. **Le boycott**: abus du travail · 35%
5. **Le lanceur d'alerte**: fraude corporative · 58%
6. **Le registre de moelle osseuse**: santé publique · 50%
7. **La pêcherie commune**: surexploitation · 70%
8. **La liste noire**: harcèlement · 50%
9. **La grève climatique**: réduction d'émissions · 50%
10. **L'insurrection**: ville occupée · 50%

Le **Résumé de tes choix** montre :
- Schéma de coopération (X sur Y répondus)
- Les dix scénarios en icônes (bleu : coopération, rouge : égoïsme, gris : sans réponse)
- Ta coopération à côté de celle du monde, dans les mêmes situations
- **Top 3** où tu t'es démarqué par la coopération
- **Top 3** où tu t'es démarqué par l'égoïsme
- Disponible progressivement depuis la première réponse

### 🎵 Son
Web Audio API. Toggle dans la barre du haut, ACTIVÉ par défaut.

### 🎨 Apparence
Thème sombre et clair, deux grands boutons d'arcade, le monde en 100 petits personnages avec la ligne des 50%, icônes et carte maison, polices du système (rien n'est chargé depuis d'autres sites), favicon alternant, question de seuil provocatrice.

### 🥚 Easter eggs
- **10× rouge à la suite**
- **Les deux boutons en <250ms** → Question cachée #17
- **3:33 heure locale** → Question cachée #18

### 🌐 Internationalisation
Trois langues complètes (EN, PL, FR), ~210 clés chacune. Auto-détection, `?lang=`, sub-écrans se re-rendent au changement.

### 🛡️ Confidentialité et sécurité
- **Pas d'analytics, pas de trackers tiers, pas de publicité**
- UUID v4 anonyme en localStorage
- Code pays Cloudflare uniquement ; l'adresse IP est gardée environ une minute, seulement dans le limiteur de requêtes
- RGPD/GDPR conforme
- **Worker durci** : CORS restreint, validation Origin/Referer/UUID, limite de requêtes en mémoire (aucune adresse IP enregistrée), un seul vote par identifiant
- **En-têtes HTTP durcis** : CSP (scripts et feuilles de style du site uniquement, aucun code dans le HTML), HSTS (2 ans), X-Frame-Options DENY, COOP, Permissions-Policy
- **`.well-known/security.txt`** (RFC 9116)

### ❓ Système d'aide
Bouton `?` ouvre un guide en 9 sections. Localisé EN/PL/FR.

---

## Architecture

### Frontend
Fichiers statiques (`index.html`, `styles.css`, `app.js`, `theme.js`), vanilla JS, CSS avec design tokens (thème sombre et clair), polices du système, SVG, Canvas API, Web Audio API. Hébergé sur Cloudflare (Worker avec fichiers statiques, réglages dans `wrangler.jsonc`).

### Backend
Cloudflare Worker (`worker.js`) + KV (`STATS`), avec en option une base D1 (`DB`) : chaque vote devient alors une transaction. Le site l'utilise depuis le 25 décembre 2026. Tests : `node --test test/worker.test.mjs`. Endpoints :

```
GET  /api/stats
POST /api/vote
GET  /api/scenario/:id/stats
POST /api/scenario/:id/vote
```

### Licence
Auteur : Kacper (KWH), 2026. **[PolyForm Noncommercial 1.0.0](LICENSE)** : gratuit pour tout usage non commercial. Chaque copie que tu transmets doit inclure la licence et la ligne `Required Notice`, qui dit qui est l'auteur. L'usage commercial demande une licence de l'auteur : [écris-moi](https://gamestheory.org/meczydupek/en/#contact) ou ouvre une issue.

---

## Setup (pour développeurs)

Les étapes sont décrites dans la section EN ci-dessus.

---

## Sources et inspirations

Mêmes publications que dans la section EN ci-dessus.

---

## Roadmap

- [x] Trois langues (EN, PL, FR)
- [x] Dix scénarios réels avec statistiques globales
- [x] Résumé de tes choix avec comparaison statistique et Top 3
- [x] Sécurité durcie (CSP, HSTS, security.txt, rate limiting)
- [ ] Plus de langues (DE, ES, IT)
- [ ] Mécanique « dernière chance »
- [ ] Plus d'essais
- [ ] Mode « comparer avec des amis »
- [ ] Salons de classe/groupe
- [ ] Plus de scénarios

---

## Contact

Projet personnel. Issues, suggestions et traductions bienvenues via GitHub.

---

*Si tous ceux que tu connais vont mourir de toute façon, ce qui compte est le genre de personne que tu choisis d'être en chemin.*
