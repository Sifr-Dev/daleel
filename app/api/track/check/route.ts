import { NextRequest, NextResponse } from "next/server";
import { checkKeyword, MissingKeyError } from "@/lib/service";

export async function POST(req: NextRequest) {
  let id = "";
  try {
    const body = (await req.json()) as { id?: string };
    id = String(body.id ?? "");
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  if (!id) {
    return NextResponse.json({ error: "invalid_id" }, { status: 400 });
  }
  try {
    const results = await checkKeyword(id);
    return NextResponse.json({ results });
  } catch (e) {
    if (e instanceof MissingKeyError) {
      return NextResponse.json({ error: "missing_key" }, { status: 503 });
    }
    return NextResponse.json({ error: "check_failed" }, { status: 500 });
  }
}
