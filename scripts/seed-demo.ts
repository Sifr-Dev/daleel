// Loads the saved demo responses into the store so the UI can be tried
// without a key and without spending searches. Run: npm run seed:demo
import fs from "fs";
import path from "path";
import { getDb } from "../lib/mongo";
import { normalizeQuery } from "../lib/db";
import { setCached } from "../lib/cache";
import { addKeyword } from "../lib/store";
import { MARKETS } from "../lib/markets";
import { serpResponseSchema } from "../lib/serpapi";
import { findPosition } from "../lib/rank";

const QUERY = "سعر الذهب اليوم";

function fixture(market: string) {
  return JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "tests", "fixtures", `gold-${market}.json`), "utf8")
  );
}

async function main() {
  const db = await getDb();
  const now = new Date();
  const qn = normalizeQuery(QUERY);

  for (const m of MARKETS) {
    const parsed = serpResponseSchema.parse(fixture(m.code));
    await setCached(qn, m.code, parsed, false, now.toISOString());
  }

  const run = await db
    .collection("compare_runs")
    .insertOne({ query: qn, created_at: now.toISOString() });
  const runId = run.insertedId.toHexString();
  await db.collection("compare_run_results").insertMany(
    MARKETS.map((m) => ({ run_id: runId, market: m.code, raw_json: JSON.stringify(fixture(m.code)) }))
  );

  const kwId = await addKeyword(QUERY, "goldpricetoday.com");
  const history: Record<string, (number | null)[]> = { eg: [4, 2, 1], sa: [3, 2, 1], ae: [5, 3, 1], ma: [2, 1, 1] };
  for (const m of MARKETS) {
    const parsed = serpResponseSchema.parse(fixture(m.code));
    history[m.code][2] = findPosition(parsed.organic_results, "goldpricetoday.com");
    for (let i = 0; i < 3; i += 1) {
      const d = new Date(now.getTime() - (2 - i) * 24 * 60 * 60 * 1000);
      await db.collection("rank_checks").insertOne({
        keyword_id: kwId,
        market: m.code,
        position: history[m.code][i],
        checked_at: d.toISOString(),
      });
    }
  }

  console.log(`Seeded compare run ${runId} and keyword ${kwId} for "${QUERY}"`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
