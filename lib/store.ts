import { getDb, idOf } from "./mongo";
import type { MarketCode } from "./markets";

export interface KeywordRow {
  id: string;
  keyword: string;
  domain: string;
  created_at: string;
}

export interface CheckRow {
  keyword_id: string;
  market: MarketCode;
  position: number | null;
  checked_at: string;
}

export async function listKeywords(): Promise<KeywordRow[]> {
  const db = await getDb();
  const docs = await db.collection("tracked_keywords").find({}).sort({ _id: -1 }).toArray();
  return docs.map((d) => ({
    id: d._id.toHexString(),
    keyword: d.keyword,
    domain: d.domain,
    created_at: d.created_at,
  }));
}

export async function addKeyword(keyword: string, domain: string): Promise<string> {
  const db = await getDb();
  const result = await db.collection("tracked_keywords").insertOne({
    keyword,
    domain,
    created_at: new Date().toISOString(),
  });
  return result.insertedId.toHexString();
}

export async function deleteKeyword(id: string): Promise<boolean> {
  const oid = idOf(id);
  if (!oid) return false;
  const db = await getDb();
  await db.collection("rank_checks").deleteMany({ keyword_id: id });
  const result = await db.collection("tracked_keywords").deleteOne({ _id: oid });
  return result.deletedCount === 1;
}

export async function listChecks(): Promise<CheckRow[]> {
  const db = await getDb();
  const docs = await db
    .collection("rank_checks")
    .find({})
    .sort({ checked_at: 1, _id: 1 })
    .toArray();
  return docs.map((d) => ({
    keyword_id: d.keyword_id,
    market: d.market,
    position: d.position,
    checked_at: d.checked_at,
  }));
}
