import type { SerpResponse } from "./serpapi";
import { MARKETS, type MarketCode } from "./markets";

export interface CompareRow {
  link: string;
  title: string;
  domain: string;
  snippet: string;
  positions: Record<MarketCode, number | null>;
  marketCount: number;
}

export function domainOf(link: string): string {
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return link;
  }
}

function bestPosition(row: CompareRow): number {
  const present = Object.values(row.positions).filter((p): p is number => p !== null);
  return present.length ? Math.min(...present) : Number.MAX_SAFE_INTEGER;
}

export function alignResults(perMarket: Partial<Record<MarketCode, SerpResponse>>): CompareRow[] {
  const rows = new Map<string, CompareRow>();
  for (const m of MARKETS) {
    const res = perMarket[m.code];
    if (!res) continue;
    for (const r of res.organic_results) {
      let row = rows.get(r.link);
      if (!row) {
        row = {
          link: r.link,
          title: r.title,
          domain: domainOf(r.link),
          snippet: r.snippet ?? "",
          positions: { eg: null, sa: null, ae: null, ma: null },
          marketCount: 0,
        };
        rows.set(r.link, row);
      }
      row.positions[m.code] = r.position;
      if (!row.title && r.title) row.title = r.title;
      if (!row.snippet && r.snippet) row.snippet = r.snippet;
    }
  }
  const list = [...rows.values()];
  for (const row of list) {
    row.marketCount = Object.values(row.positions).filter((p) => p !== null).length;
  }
  list.sort((a, b) => b.marketCount - a.marketCount || bestPosition(a) - bestPosition(b));
  return list;
}
