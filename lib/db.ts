import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

let singleton: Database.Database | null = null;

export function getDb(dbPath?: string): Database.Database {
  if (singleton && !dbPath) return singleton;
  const p = dbPath ?? process.env.DB_PATH ?? path.join(process.cwd(), "data", "app.db");
  if (p !== ":memory:") {
    fs.mkdirSync(path.dirname(p), { recursive: true });
  }
  const d = new Database(p);
  d.pragma("journal_mode = WAL");
  migrate(d);
  if (!dbPath) singleton = d;
  return d;
}

function migrate(d: Database.Database): void {
  d.exec(`
    CREATE TABLE IF NOT EXISTS cached_results (
      query_normalized TEXT NOT NULL,
      market TEXT NOT NULL,
      fetched_at TEXT NOT NULL,
      raw_json TEXT NOT NULL,
      live INTEGER NOT NULL DEFAULT 1,
      PRIMARY KEY (query_normalized, market)
    );
    CREATE TABLE IF NOT EXISTS compare_runs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      query TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS compare_run_results (
      run_id INTEGER NOT NULL,
      market TEXT NOT NULL,
      raw_json TEXT NOT NULL,
      PRIMARY KEY (run_id, market)
    );
    CREATE TABLE IF NOT EXISTS tracked_keywords (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      keyword TEXT NOT NULL,
      domain TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS rank_checks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      keyword_id INTEGER NOT NULL,
      market TEXT NOT NULL,
      position INTEGER,
      checked_at TEXT NOT NULL
    );
  `);
}

export function normalizeQuery(q: string): string {
  return q.trim().replace(/\s+/g, " ");
}
