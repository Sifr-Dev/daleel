// Manual live check against the real SerpApi account.
// Run with: SERPAPI_KEY=... MONGODB_URI=... npx tsx scripts/live-check.ts
// Never runs in CI. Writes a dated note to VALIDATION.md.
import fs from "fs";
import { MARKETS } from "../lib/markets";
import { runCompare, checkKeyword, loadCompare } from "../lib/service";
import { addKeyword } from "../lib/store";
import { alignResults } from "../lib/compare";

async function main() {
  if (!process.env.SERPAPI_KEY) {
    console.error("SERPAPI_KEY is not set");
    process.exit(1);
  }
  const query = process.argv[2] ?? "سعر الذهب اليوم";
  console.log(`Running live compare for: ${query}`);
  const { id } = await runCompare(query);
  const stored = await loadCompare(id);
  if (!stored) throw new Error("compare run not stored");

  const rows = alignResults(stored.perMarket);
  const counts = MARKETS.map(
    (m) => `${m.code}: ${stored.perMarket[m.code]?.organic_results.length ?? 0} organic`
  );
  console.log("Results per market:", counts.join(", "));
  console.log(`Aligned rows: ${rows.length}, shared: ${rows.filter((r) => r.marketCount === 4).length}`);

  const kwId = await addKeyword(query, "wikipedia.org");
  const check = await checkKeyword(kwId);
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
