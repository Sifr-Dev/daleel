import { MARKETS, type MarketCode } from "./markets";
import { normalizeQuery } from "./db";
import { getCached, setCached } from "./cache";
import { getDb, idOf } from "./mongo";
import { searchGoogle, serpResponseSchema, type SerpResponse } from "./serpapi";
import { findPosition } from "./rank";

export class MissingKeyError extends Error {
  constructor() {
    super("SERPAPI_KEY is not set");
    this.name = "MissingKeyError";
  }
}

export async function fetchMarket(
  query: string,
  market: MarketCode
): Promise<{ response: SerpResponse; fromCache: boolean }> {
  const qn = normalizeQuery(query);
  const cached = await getCached(qn, market);
  if (cached) return { response: cached, fromCache: true };

  const apiKey = process.env.SERPAPI_KEY;
  if (!apiKey) throw new MissingKeyError();

  const m = MARKETS.find((x) => x.code === market);
  if (!m) throw new Error(`Unknown market ${market}`);
  const response = await searchGoogle({ query, market: m, apiKey });
  await setCached(qn, market, response, true);
  return { response, fromCache: false };
}

export interface RunCompareResult {
  id: string;
  anyLive: boolean;
}

export async function runCompare(query: string): Promise<RunCompareResult> {
  const qn = normalizeQuery(query);
  const results = await Promise.all(MARKETS.map((m) => fetchMarket(query, m.code)));

  const db = await getDb();
  const run = await db
    .collection("compare_runs")
    .insertOne({ query: qn, created_at: new Date().toISOString() });
  const id = run.insertedId.toHexString();

  await db.collection("compare_run_results").insertMany(
    MARKETS.map((m, i) => ({
      run_id: id,
      market: m.code,
      raw_json: JSON.stringify(results[i].response),
    }))
  );

  return { id, anyLive: results.some((r) => !r.fromCache) };
}

export interface StoredCompare {
  id: string;
  query: string;
  createdAt: string;
  perMarket: Partial<Record<MarketCode, SerpResponse>>;
}

function isMarketCode(value: string): value is MarketCode {
  return MARKETS.some((m) => m.code === value);
}

export async function loadCompare(id: string): Promise<StoredCompare | null> {
  const oid = idOf(id);
  if (!oid) return null;
  const db = await getDb();
  const run = await db.collection("compare_runs").findOne({ _id: oid });
  if (!run) return null;
  const rows = await db.collection("compare_run_results").find({ run_id: id }).toArray();

  const perMarket: Partial<Record<MarketCode, SerpResponse>> = {};
  for (const row of rows) {
    if (!isMarketCode(row.market)) continue;
    try {
      perMarket[row.market] = serpResponseSchema.parse(JSON.parse(row.raw_json));
    } catch {
      // skip unparsable stored result
    }
  }
  return { id, query: run.query, createdAt: run.created_at, perMarket };
}

export interface CheckResult {
  market: MarketCode;
  position: number | null;
}

export async function checkKeyword(id: string): Promise<CheckResult[]> {
  const oid = idOf(id);
  if (!oid) throw new Error(`Invalid keyword id ${id}`);
  const db = await getDb();
  const kw = await db.collection("tracked_keywords").findOne({ _id: oid });
  if (!kw) throw new Error(`Unknown keyword ${id}`);

  const results: CheckResult[] = [];
  for (const m of MARKETS) {
    const { response } = await fetchMarket(kw.keyword, m.code);
    const position = findPosition(response.organic_results, kw.domain);
    await db.collection("rank_checks").insertOne({
      keyword_id: id,
      market: m.code,
      position,
      checked_at: new Date().toISOString(),
    });
    results.push({ market: m.code, position });
  }
  return results;
}
