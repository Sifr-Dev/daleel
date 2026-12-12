<p align="center"><img src="assets/brand/product.svg" alt="daleel" width="64" height="64"></p>

# Daleel (دليل)

**English** | [العربية](README.ar.md)

**العربية أولا:** دليل فيديو يشرح تطبيق SerpApi كامل، خطوة بخطوة.

[![Arabic tutorial video](media/daleel-tutorial-ar.gif)](media/daleel-tutorial-ar.mp4)

[![English tutorial video](media/daleel-tutorial-en.gif)](media/daleel-tutorial-en.mp4)

Full videos: [Arabic MP4](media/daleel-tutorial-ar.mp4) · [English MP4](media/daleel-tutorial-en.mp4)

Daleel (دليل, "guide") is a **complete SerpApi application**: it compares how
Google answers the same Arabic query in Egypt, Saudi Arabia, the UAE and
Morocco, side by side, and tracks a domain's rank in each market over time.

It is not a tutorial demo. The repository contains the production dashboard,
the rank tracker, the bilingual UI, a MongoDB store, fixture-backed tests,
a manual live-check script and the `serpkit` contract suite.

## What is included

- **Four-market comparison dashboard** — one Arabic query, four Google
  markets, with organic ranks, ads, local pack, People Also Ask and related
  searches aligned in a single view. Shared results and results unique to a
  market are marked.
- **Rank tracker** — a domain's position per country, checked on demand, with
  history charts.
- **Bilingual UI** — Arabic first and fully RTL, with an English toggle and an
  Arabic (Eastern) numerals option.
- **MongoDB store** — every (query, market) response is cached for 24 hours,
  and rank history lives in the same shared database. `MONGODB_URI` is the
  only store configuration needed; `MONGODB_DB` defaults to `daleel`.
- **Fixture-backed tests** — `npm test` runs Vitest against saved SerpApi
  responses; no network and no API key are used.
- **Live-check script** — `npm run live-check` makes real SerpApi calls for one
  query and writes a dated validation note.
- **serpkit contract suite** — `serpkit/` is a language-neutral SerpApi-style
  contract: a fixture server, a 19-case JSON spec, five independent runners
  (Go, Rust, TypeScript, Ruby, C#), and a mutation gate that requires each
  deliberately broken client to fail.

## Run it

Needs Node 20+ and a SerpApi key (the free plan works).

```bash
cp .env.example .env   # add SERPAPI_KEY
npm install
npm run dev
```

Then open the local URL printed by Next.js. `npm run seed:demo` fills the
local database with saved fixtures if you want to browse the UI before adding
a key.

## How it uses SerpApi

One compare runs four searches, one per market:

| Market | google_domain | gl | hl |
|---|---|---|---|
| Egypt | google.com.eg | eg | ar |
| Saudi Arabia | google.com.sa | sa | ar |
| UAE | google.ae | ae | ar |
| Morocco | google.co.ma | ma | ar |

Every request uses `engine=google`, `device=desktop`, `num=20`. The key stays
in a server-side environment variable and is never sent to the browser.

The free plan allows 250 searches a month, so the app is built around budget
discipline: each (query, market) result is cached for 24 hours, the four
market calls for one compare run in parallel, and the footer shows the
remaining monthly searches from the account endpoint. Tests run against saved
responses, never against the live API.

The response blocks in use: `organic_results` powers the compare view and the
rank tracker, `ads` and `local_results` power the market insights,
`related_questions` and `related_searches` expose dialect and intent
differences per country.

## Testing and validation

```bash
npm test              # Vitest against saved fixtures, no network
npm run typecheck     # tsc --noEmit
npm run build         # production build
npm run live-check    # real SerpApi calls; requires SERPAPI_KEY
```

The `serpkit/` suite has its own instructions in
[`serpkit/README.md`](serpkit/README.md). In short, `verify/run_all.sh` builds
the fixture server and every runner, runs all runners against the 19-case
contract, then runs the mutation and claims gates. It uses only
`127.0.0.1` and needs no SerpApi key.

## Repository layout

| Path | What it is |
|---|---|
| `app/`, `lib/`, `scripts/`, `tests/` | the Daleel Next.js application, tests and live-check script |
| `serpkit/` | the SerpApi-style contract suite and five runners |
| `media/` | the rendered Arabic and English tutorial videos |
| `docs/` | demo script and Arabic write-up |

## Limits

Four markets in v1, Google Search only, rank checks run on demand, free-plan
budget. Maps and News are the v2 direction. The fixture-backed tests need no
network or credentials; live calls require `SERPAPI_KEY`. Deployment is on
Vercel at `https://daleel-psi.vercel.app`, with MongoDB as the shared store so
results survive across serverless invocations. See `.env.example` for the
runtime configuration.

Arabic: [README.ar.md](README.ar.md).

<p align="center"><picture><source media="(prefers-color-scheme: light)" srcset="assets/brand/lockup-horizontal-light.svg"><img src="assets/brand/lockup-horizontal-dark.svg" alt="Sifr" width="240"></picture><br><sub>Part of <a href="https://sifr.is-a.dev">Sifr / صفر</a> · <a href="assets/brand/README.md">Brand assets</a></sub></p>
