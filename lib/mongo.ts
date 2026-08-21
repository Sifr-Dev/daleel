import { MongoClient, ObjectId, type Db } from "mongodb";

/** One connection and one set of indexes per server process. */
let dbPromise: Promise<Db> | null = null;

export function idOf(value: string): ObjectId | null {
  return ObjectId.isValid(value) ? new ObjectId(value) : null;
}

export async function getDb(): Promise<Db> {
  if (!dbPromise) {
    dbPromise = (async () => {
      const uri = process.env.MONGODB_URI;
      if (!uri) throw new Error("MONGODB_URI is not set");
      const client = await new MongoClient(uri).connect();
      const db = client.db(process.env.MONGODB_DB ?? "daleel");

      await db
        .collection("cached_results")
        .createIndex({ query_normalized: 1, market: 1 }, { unique: true });
      await db
        .collection("compare_run_results")
        .createIndex({ run_id: 1, market: 1 }, { unique: true });
      await db
        .collection("rank_checks")
        .createIndex({ keyword_id: 1, checked_at: 1, _id: 1 });

      return db;
    })().catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
}
