import { NextRequest, NextResponse } from "next/server";
import { normalizeDomain } from "@/lib/rank";
import { addKeyword, deleteKeyword, listChecks, listKeywords } from "@/lib/store";

export async function GET() {
  const [keywords, checks] = await Promise.all([listKeywords(), listChecks()]);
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
  const id = await addKeyword(keyword, domain);
  return NextResponse.json({ id });
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!(await deleteKeyword(id))) {
    return NextResponse.json({ error: "invalid_id" }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
