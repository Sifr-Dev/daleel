import { localResultsOf, type SerpResponse } from "./serpapi";
import { MARKETS, type MarketCode } from "./markets";
import { domainOf } from "./compare";

export interface MarketInsights {
  sharedDomains: string[];
  uniqueDomains: Record<MarketCode, string[]>;
  ads: Record<MarketCode, { title: string; domain: string }[]>;
  peopleAlsoAsk: Record<MarketCode, { question: string; unique: boolean }[]>;
  relatedSearches: Record<MarketCode, string[]>;
  localPack: Record<MarketCode, { title: string; type?: string; rating?: number; address?: string }[]>;
}

export function computeInsights(perMarket: Partial<Record<MarketCode, SerpResponse>>): MarketInsights {
  const domainSets = new Map<MarketCode, Set<string>>();
  const questionSets = new Map<MarketCode, Set<string>>();

  for (const m of MARKETS) {
    const res = perMarket[m.code];
    domainSets.set(
      m.code,
      new Set((res?.organic_results ?? []).map((r) => domainOf(r.link)))
    );
    questionSets.set(
      m.code,
      new Set((res?.related_questions ?? []).map((q) => q.question))
    );
  }

  const codes = MARKETS.map((m) => m.code);
  const sharedDomains = [...(domainSets.get(codes[0]) ?? new Set<string>())].filter((d) =>
    codes.every((c) => domainSets.get(c)?.has(d))
  );

  const uniqueDomains = {} as Record<MarketCode, string[]>;
  for (const c of codes) {
    const others = new Set<string>();
    for (const o of codes) {
      if (o !== c) for (const d of domainSets.get(o) ?? []) others.add(d);
    }
    uniqueDomains[c] = [...(domainSets.get(c) ?? [])].filter((d) => !others.has(d));
  }

  const allQuestions = new Map<string, number>();
  for (const c of codes) {
    for (const q of questionSets.get(c) ?? []) {
      allQuestions.set(q, (allQuestions.get(q) ?? 0) + 1);
    }
  }

  const ads = {} as MarketInsights["ads"];
  const peopleAlsoAsk = {} as MarketInsights["peopleAlsoAsk"];
  const relatedSearches = {} as MarketInsights["relatedSearches"];
  const localPack = {} as MarketInsights["localPack"];

  for (const m of MARKETS) {
    const res = perMarket[m.code];
    ads[m.code] = (res?.ads ?? []).map((a) => ({
      title: a.title,
      domain: a.link ? domainOf(a.link) : a.displayed_link ?? "",
    }));
    peopleAlsoAsk[m.code] = (res?.related_questions ?? []).map((q) => ({
      question: q.question,
      unique: (allQuestions.get(q.question) ?? 0) === 1,
    }));
    relatedSearches[m.code] = (res?.related_searches ?? []).map((r) => r.query);
    localPack[m.code] = localResultsOf(res ?? ({} as SerpResponse)).map((p) => ({
      title: p.title,
      type: p.type,
      rating: p.rating,
      address: p.address,
    }));
  }

  return { sharedDomains, uniqueDomains, ads, peopleAlsoAsk, relatedSearches, localPack };
}
