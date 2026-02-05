import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { checkKeyword, MissingKeyError } from "@/lib/service";

export async function POST(req: NextRequest) {
  let id = 0;
  try {
    const body = (await req.json()) as { id?: number };
    id = Number(body.id);
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "invalid_id" }, { status: 400 });
  }
  try {
    const db = getDb();
    const results = await checkKeyword(db, id);
    return NextResponse.json({ results });
  } catch (e) {
    if (e instanceof MissingKeyError) {
      return NextResponse.json({ error: "missing_key" }, { status: 503 });
    }
    return NextResponse.json({ error: "check_failed" }, { status: 500 });
  }
}
