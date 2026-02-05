// Loads the saved demo responses into the local database so the UI can be
// tried without a key and without spending searches. Run: npm run seed:demo
import fs from "fs";
import path from "path";
import { getDb, normalizeQuery } from "../lib/db";
import { setCached } from "../lib/cache";
import { MARKETS } from "../lib/markets";
import { serpResponseSchema } from "../lib/serpapi";
import { findPosition } from "../lib/rank";

const QUERY = "سعر الذهب اليوم";

function main() {
  const db = getDb();
  const now = new Date();

  for (const m of MARKETS) {
    const raw = JSON.parse(
      fs.readFileSync(path.join(__dirname, "..", "tests", "fixtures", `gold-${m.code}.json`), "utf8")
    );
    const parsed = serpResponseSchema.parse(raw);
    setCached(db, normalizeQuery(QUERY), m.code, parsed, false, now.toISOString());
  }

  const runId = db
    .prepare("INSERT INTO compare_runs (query, created_at) VALUES (?, ?)")
    .run(normalizeQuery(QUERY), now.toISOString()).lastInsertRowid as number;
  const insertRun = db.prepare(
    "INSERT INTO compare_run_results (run_id, market, raw_json) VALUES (?, ?, ?)"
  );
  for (const m of MARKETS) {
    const raw = JSON.parse(
      fs.readFileSync(path.join(__dirname, "..", "tests", "fixtures", `gold-${m.code}.json`), "utf8")
    );
    insertRun.run(runId, m.code, JSON.stringify(raw));
  }

  const kwId = db
    .prepare("INSERT INTO tracked_keywords (keyword, domain, created_at) VALUES (?, ?, ?)")
    .run(QUERY, "goldpricetoday.com", now.toISOString()).lastInsertRowid as number;

  const insertCheck = db.prepare(
    "INSERT INTO rank_checks (keyword_id, market, position, checked_at) VALUES (?, ?, ?, ?)"
  );
  const history: Record<string, (number | null)[]> = { eg: [4, 2, 1], sa: [3, 2, 1], ae: [5, 3, 1], ma: [2, 1, 1] };
  for (const m of MARKETS) {
    const raw = JSON.parse(
      fs.readFileSync(path.join(__dirname, "..", "tests", "fixtures", `gold-${m.code}.json`), "utf8")
    );
    const parsed = serpResponseSchema.parse(raw);
    const livePos = findPosition(parsed.organic_results, "goldpricetoday.com");
    history[m.code][2] = livePos;
    history[m.code].forEach((position, i) => {
      const d = new Date(now.getTime() - (2 - i) * 24 * 60 * 60 * 1000);
      insertCheck.run(kwId, m.code, position, d.toISOString());
    });
  }

  console.log(`Seeded compare run ${runId} and keyword ${kwId} for "${QUERY}"`);
}

main();
