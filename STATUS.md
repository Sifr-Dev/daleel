# Daleel (دليل) status

Snapshot of the tree at the rename commit, exported on December 5, 2026.

## Build
Next.js 16 (App Router) with TypeScript, better-sqlite3 for storage and zod
for response parsing. Node 20+.

```
cp .env.example .env    # set SERPAPI_KEY
npm install
npm run build           # production build
npm run start           # serve the production build
npm run dev             # dev server
```

`.env.example` is listed in `.gitignore` in the repo, so it is not part of
the commit; it is included in this archive as a one line placeholder.

Data lives in a local SQLite file created on first run (cache plus rank
history). `npm run seed:demo` fills it with saved fixtures so the UI works
without a key. `npm run live-check` makes real SerpApi calls and needs a key.

## Test
`npm test` runs vitest against saved SerpApi responses, no network. Last run
at this commit: 26 tests across 4 files, all passing. `npm run typecheck`
(tsc --noEmit) is clean and `npm run build` succeeds.

## State
The app is called Daleel (دليل). The Latin and Arabic names both appear in the
site header and on the home page, and the document title carries both.

Working app, verified in a real browser (Chromium via Playwright) against the
production build: compare, insights, rank tracker, RTL Arabic layout, English
toggle, Arabic numerals toggle, budget badge, zero console errors. That check
was run before the rename; the rename changes only names, the header markup
and its styles.

Not yet done: no live SerpApi call has been made from this app. The SerpApi
account opened for testing is blocked at phone SMS verification on the free
plan, so no API key exists yet. All UI and data paths were exercised through
fixtures and the seeded database.

Nothing has been pushed, published or deployed.

## Open items
- API key for live testing, and a check of real responses against the saved
  fixtures.
- Domain and deploy target are undecided.
- SQLite on a serverless host such as Vercel needs a different store (Turso,
  Postgres, or a volume), since the filesystem is not persistent there.
- Repo publication timing and where the write-up goes are undecided.
