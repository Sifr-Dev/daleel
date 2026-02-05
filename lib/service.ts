import type Database from "better-sqlite3";
import { MARKETS, type MarketCode } from "./markets";
import { normalizeQuery } from "./db";
import { getCached, setCached } from "./cache";
import { searchGoogle, serpResponseSchema, type SerpResponse } from "./serpapi";
import { findPosition } from "./rank";

export class MissingKeyError extends Error {
  constructor() {
    super("SERPAPI_KEY is not set");
    this.name = "MissingKeyError";
  }
}

export async function fetchMarket(
  db: Database.Database,
  query: string,
  market: MarketCode
): Promise<{ response: SerpResponse; fromCache: boolean }> {
  const qn = normalizeQuery(query);
  const cached = getCached(db, qn, market);
  if (cached) return { response: cached, fromCache: true };

  const apiKey = process.env.SERPAPI_KEY;
  if (!apiKey) throw new MissingKeyError();

  const m = MARKETS.find((x) => x.code === market);
  if (!m) throw new Error(`Unknown market ${market}`);
  const response = await searchGoogle({ query, market: m, apiKey });
  setCached(db, qn, market, response, true);
  return { response, fromCache: false };
}

export async function runCompare(
  db: Database.Database,
  query: string
): Promise<{ id: number; anyLive: boolean }> {
  const qn = normalizeQuery(query);
  const results = await Promise.all(MARKETS.map((m) => fetchMarket(db, query, m.code)));

  const created = new Date().toISOString();
  const runId = db
    .prepare("INSERT INTO compare_runs (query, created_at) VALUES (?, ?)")
    .run(qn, created).lastInsertRowid as number;

  const insert = db.prepare(
    "INSERT INTO compare_run_results (run_id, market, raw_json) VALUES (?, ?, ?)"
  );
  MARKETS.forEach((m, i) => {
    insert.run(runId, m.code, JSON.stringify(results[i].response));
  });

  return { id: runId, anyLive: results.some((r) => !r.fromCache) };
}

export interface StoredCompare {
  id: number;
  query: string;
  createdAt: string;
  perMarket: Partial<Record<MarketCode, SerpResponse>>;
}

export function loadCompare(db: Database.Database, id: number): StoredCompare | null {
  const run = db.prepare("SELECT id, query, created_at FROM compare_runs WHERE id = ?").get(id) as
    | { id: number; query: string; created_at: string }
    | undefined;
  if (!run) return null;
  const rows = db
    .prepare("SELECT market, raw_json FROM compare_run_results WHERE run_id = ?")
    .all(id) as { market: MarketCode; raw_json: string }[];
  const perMarket: Partial<Record<MarketCode, SerpResponse>> = {};
  for (const r of rows) {
    try {
      perMarket[r.market] = serpResponseSchema.parse(JSON.parse(r.raw_json));
    } catch {
      // skip unparsable stored result
    }
  }
  return { id: run.id, query: run.query, createdAt: run.created_at, perMarket };
}

export async function checkKeyword(
  db: Database.Database,
  keywordId: number
): Promise<{ market: MarketCode; position: number | null }[]> {
  const kw = db
    .prepare("SELECT id, keyword, domain FROM tracked_keywords WHERE id = ?")
    .get(keywordId) as { id: number; keyword: string; domain: string } | undefined;
  if (!kw) throw new Error(`Unknown keyword ${keywordId}`);

  const results: { market: MarketCode; position: number | null }[] = [];
  const insert = db.prepare(
    "INSERT INTO rank_checks (keyword_id, market, position, checked_at) VALUES (?, ?, ?, ?)"
  );
  for (const m of MARKETS) {
    const { response } = await fetchMarket(db, kw.keyword, m.code);
    const position = findPosition(response.organic_results, kw.domain);
    insert.run(kw.id, m.code, position, new Date().toISOString());
    results.push({ market: m.code, position });
  }
  return results;
}
