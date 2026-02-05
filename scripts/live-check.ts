// Manual live check against the real SerpApi account.
// Run with: SERPAPI_KEY=... npx tsx scripts/live-check.ts
// Never runs in CI. Writes a dated note to VALIDATION.md.
import fs from "fs";
import { MARKETS } from "../lib/markets";
import { getDb, normalizeQuery } from "../lib/db";
import { setCached } from "../lib/cache";
import { runCompare, checkKeyword, loadCompare } from "../lib/service";
import { alignResults } from "../lib/compare";

async function main() {
  if (!process.env.SERPAPI_KEY) {
    console.error("SERPAPI_KEY is not set");
    process.exit(1);
  }
  const dbPath = process.env.DB_PATH ?? ":memory:";
  const db = dbPath === ":memory:" ? getDb(":memory:") : getDb(dbPath);

  const query = process.argv[2] ?? "سعر الذهب اليوم";
  console.log(`Running live compare for: ${query}`);
  const { id } = await runCompare(db, query);
  const stored = loadCompare(db, id);
  if (!stored) throw new Error("compare run not stored");

  const rows = alignResults(stored.perMarket);
  const counts = MARKETS.map(
    (m) => `${m.code}: ${stored.perMarket[m.code]?.organic_results.length ?? 0} organic`
  );
  console.log("Results per market:", counts.join(", "));
  console.log(`Aligned rows: ${rows.length}, shared: ${rows.filter((r) => r.marketCount === 4).length}`);

  const kwId = db
    .prepare("INSERT INTO tracked_keywords (keyword, domain, created_at) VALUES (?, ?, ?)")
    .run(query, "wikipedia.org", new Date().toISOString()).lastInsertRowid as number;
  const check = await checkKeyword(db, kwId);
  console.log("Rank check for wikipedia.org:", JSON.stringify(check));

  const note = [
    `# Live validation`,
    ``,
    `Date: ${new Date().toISOString().slice(0, 10)}`,
    `Query: ${query}`,
    `Results per market: ${counts.join(", ")}`,
    `Aligned rows: ${rows.length}, shared across all four markets: ${rows.filter((r) => r.marketCount === 4).length}`,
    `Rank check (wikipedia.org): ${check.map((c) => `${c.market}=${c.position ?? "not found"}`).join(", ")}`,
    ``,
  ].join("\n");
  fs.writeFileSync("VALIDATION.md", note);
  console.log("Wrote VALIDATION.md");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
