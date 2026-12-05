import { getDb } from "./mongo";
import { serpResponseSchema, type SerpResponse } from "./serpapi";

export const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

interface CacheRow {
  raw_json: string;
  fetched_at: string;
}

export async function getCached(
  queryNormalized: string,
  market: string,
  now: number = Date.now()
): Promise<SerpResponse | null> {
  const db = await getDb();
  const row = await db.collection<CacheRow>("cached_results").findOne(
    { query_normalized: queryNormalized, market },
    { projection: { raw_json: 1, fetched_at: 1 } }
  );
  if (!row) return null;
  if (now - Date.parse(row.fetched_at) > CACHE_TTL_MS) return null;
  try {
    return serpResponseSchema.parse(JSON.parse(row.raw_json));
  } catch {
    return null;
  }
}

export async function setCached(
  queryNormalized: string,
  market: string,
  raw: unknown,
  live: boolean,
  fetchedAt: string = new Date().toISOString()
): Promise<void> {
  const db = await getDb();
  await db.collection("cached_results").updateOne(
    { query_normalized: queryNormalized, market },
    {
      $set: {
        fetched_at: fetchedAt,
        raw_json: JSON.stringify(raw),
        live,
      },
    },
    { upsert: true }
  );
}

export async function liveFetchesThisMonth(now: Date = new Date()): Promise<number> {
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
  const db = await getDb();
  return db.collection("cached_results").countDocuments({ live: true, fetched_at: { $gte: monthStart } });
}
