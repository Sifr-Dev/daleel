import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { normalizeDomain } from "@/lib/rank";

export async function GET() {
  const db = getDb();
  const keywords = db
    .prepare("SELECT id, keyword, domain, created_at FROM tracked_keywords ORDER BY id DESC")
    .all();
  const checks = db
    .prepare(
      `SELECT keyword_id, market, position, checked_at FROM rank_checks
       ORDER BY checked_at ASC, id ASC`
    )
    .all();
  return NextResponse.json({ keywords, checks });
}

export async function POST(req: NextRequest) {
  let body: { keyword?: string; domain?: string };
  try {
    body = (await req.json()) as { keyword?: string; domain?: string };
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  const keyword = (body.keyword ?? "").trim();
  const domain = normalizeDomain(body.domain ?? "");
  if (!keyword || !domain) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }
  const db = getDb();
  const id = db
    .prepare("INSERT INTO tracked_keywords (keyword, domain, created_at) VALUES (?, ?, ?)")
    .run(keyword, domain, new Date().toISOString()).lastInsertRowid as number;
  return NextResponse.json({ id });
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "invalid_id" }, { status: 400 });
  }
  const db = getDb();
  db.prepare("DELETE FROM rank_checks WHERE keyword_id = ?").run(id);
  db.prepare("DELETE FROM tracked_keywords WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
