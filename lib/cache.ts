import type Database from "better-sqlite3";
import { serpResponseSchema, type SerpResponse } from "./serpapi";

export const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

interface CacheRow {
  raw_json: string;
  fetched_at: string;
}

export function getCached(
  db: Database.Database,
  queryNormalized: string,
  market: string,
  now: number = Date.now()
): SerpResponse | null {
  const row = db
    .prepare("SELECT raw_json, fetched_at FROM cached_results WHERE query_normalized = ? AND market = ?")
    .get(queryNormalized, market) as CacheRow | undefined;
  if (!row) return null;
  if (now - Date.parse(row.fetched_at) > CACHE_TTL_MS) return null;
  try {
    return serpResponseSchema.parse(JSON.parse(row.raw_json));
  } catch {
    return null;
  }
}

export function setCached(
  db: Database.Database,
  queryNormalized: string,
  market: string,
  raw: unknown,
  live: boolean,
  fetchedAt: string = new Date().toISOString()
): void {
  db.prepare(
    `INSERT INTO cached_results (query_normalized, market, fetched_at, raw_json, live)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (query_normalized, market)
     DO UPDATE SET fetched_at = excluded.fetched_at, raw_json = excluded.raw_json, live = excluded.live`
  ).run(queryNormalized, market, fetchedAt, JSON.stringify(raw), live ? 1 : 0);
}

export function liveFetchesThisMonth(db: Database.Database, now: Date = new Date()): number {
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
  const row = db
    .prepare("SELECT COUNT(*) AS n FROM cached_results WHERE live = 1 AND fetched_at >= ?")
    .get(monthStart) as { n: number };
  return row.n;
}
