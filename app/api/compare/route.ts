import { NextRequest, NextResponse } from "next/server";
import { getDb, normalizeQuery } from "@/lib/db";
import { runCompare, MissingKeyError } from "@/lib/service";

export async function POST(req: NextRequest) {
  let query = "";
  try {
    const body = (await req.json()) as { query?: string };
    query = normalizeQuery(body.query ?? "");
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  if (!query) {
    return NextResponse.json({ error: "empty_query" }, { status: 400 });
  }
  try {
    const db = getDb();
    const { id } = await runCompare(db, query);
    return NextResponse.json({ id });
  } catch (e) {
    if (e instanceof MissingKeyError) {
      return NextResponse.json({ error: "missing_key" }, { status: 503 });
    }
    return NextResponse.json({ error: "compare_failed" }, { status: 500 });
  }
}
