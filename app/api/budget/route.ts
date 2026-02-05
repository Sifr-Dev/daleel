import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { liveFetchesThisMonth } from "@/lib/cache";
import { getAccountInfo } from "@/lib/serpapi";

const FREE_PLAN_MONTHLY = 250;

export async function GET() {
  const apiKey = process.env.SERPAPI_KEY;
  if (apiKey) {
    const info = await getAccountInfo(apiKey);
    if (info && typeof info.plan_searches_left === "number") {
      return NextResponse.json({
        source: "account",
        left: info.plan_searches_left,
        monthly: info.plan_monthly ?? null,
        used: info.this_month_usage ?? null,
      });
    }
  }
  const db = getDb();
  const used = liveFetchesThisMonth(db);
  return NextResponse.json({
    source: "local",
    left: Math.max(0, FREE_PLAN_MONTHLY - used),
    monthly: FREE_PLAN_MONTHLY,
    used,
  });
}
