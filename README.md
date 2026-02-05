# Daleel (دليل)

Daleel (دليل, "guide") compares how Google answers the same Arabic query in
Egypt, Saudi Arabia, the UAE and Morocco, side by side.

I built it on SerpApi's Google Search API.

## What it does
- Compares one Arabic query across four markets: organic ranks, ads, local
  pack, People Also Ask and related searches.
- Aligns shared results in one view and marks results unique to each market.
- Tracks a domain's position per country over time, with history charts.
- Arabic first, fully RTL, with an English toggle and an Arabic numerals option.
- Every compare gets a stable URL you can share.

## Why I built it
Arabic search results differ by market in ways you only see when you look at
them together. A query about gold prices surfaces completely different
publishers, ads and local packs in Cairo than in Riyadh or Casablanca, and
People Also Ask exposes dialect and intent differences per country. I wanted
a real tool for that, built on SerpApi's localization parameters.

## Run it
Needs a SerpApi key (the free plan works).

```
cp .env.example .env   # add your key
npm install
npm run dev
```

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

## Limits
Four markets in v1, Google Search only, rank checks run on demand, free-plan
budget. Maps and News are the v2 direction.

Arabic: [README.ar.md](README.ar.md).
