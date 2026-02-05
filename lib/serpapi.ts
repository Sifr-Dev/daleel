import { z } from "zod";
import type { Market } from "./markets";

export const organicResultSchema = z.object({
  position: z.number(),
  title: z.string().default(""),
  link: z.string(),
  displayed_link: z.string().optional(),
  snippet: z.string().optional(),
});

export const adResultSchema = z.object({
  position: z.number().optional(),
  title: z.string().default(""),
  link: z.string().optional(),
  displayed_link: z.string().optional(),
  snippet: z.string().optional(),
});

export const localPlaceSchema = z.object({
  position: z.number().optional(),
  title: z.string().default(""),
  rating: z.number().optional(),
  reviews: z.number().optional(),
  type: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
});

export const relatedQuestionSchema = z.object({
  question: z.string(),
  snippet: z.string().optional(),
  title: z.string().optional(),
  link: z.string().optional(),
});

export const relatedSearchSchema = z.object({
  query: z.string(),
  link: z.string().optional(),
});

export const serpResponseSchema = z
  .object({
    search_metadata: z
      .object({ id: z.string().optional(), status: z.string().optional() })
      .passthrough()
      .optional(),
    search_parameters: z.record(z.string(), z.unknown()).optional(),
    search_information: z
      .object({
        total_results: z.number().optional(),
        time_taken_displayed: z.number().optional(),
        query_displayed: z.string().optional(),
      })
      .passthrough()
      .optional(),
    ads: z.array(adResultSchema).default([]),
    local_results: z
      .union([z.array(localPlaceSchema), z.object({ places: z.array(localPlaceSchema) })])
      .optional(),
    related_questions: z.array(relatedQuestionSchema).default([]),
    related_searches: z.array(relatedSearchSchema).default([]),
    organic_results: z.array(organicResultSchema).default([]),
  })
  .passthrough();

export type SerpResponse = z.infer<typeof serpResponseSchema>;
export type LocalPlace = z.infer<typeof localPlaceSchema>;

export function localResultsOf(res: SerpResponse): LocalPlace[] {
  if (!res.local_results) return [];
  if (Array.isArray(res.local_results)) return res.local_results;
  return res.local_results.places ?? [];
}

export interface SearchParams {
  query: string;
  market: Market;
  apiKey: string;
  num?: number;
}

export function buildSearchUrl({ query, market, apiKey, num = 20 }: SearchParams): string {
  const url = new URL("https://serpapi.com/search.json");
  url.searchParams.set("engine", "google");
  url.searchParams.set("q", query);
  url.searchParams.set("google_domain", market.googleDomain);
  url.searchParams.set("gl", market.gl);
  url.searchParams.set("hl", market.hl);
  url.searchParams.set("device", "desktop");
  url.searchParams.set("num", String(num));
  url.searchParams.set("api_key", apiKey);
  return url.toString();
}

type FetchLike = (url: string) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;

export async function searchGoogle(params: SearchParams, fetchImpl?: FetchLike): Promise<SerpResponse> {
  const doFetch: FetchLike = fetchImpl ?? ((u: string) => fetch(u));
  const res = await doFetch(buildSearchUrl(params));
  if (!res.ok) {
    throw new Error(`SerpApi request failed with status ${res.status}`);
  }
  const data = await res.json();
  return serpResponseSchema.parse(data);
}

export interface AccountInfo {
  plan_searches_left?: number;
  this_month_usage?: number;
  plan_monthly?: number;
}

export async function getAccountInfo(apiKey: string, fetchImpl?: FetchLike): Promise<AccountInfo | null> {
  try {
    const doFetch: FetchLike = fetchImpl ?? ((u: string) => fetch(u));
    const url = new URL("https://serpapi.com/account.json");
    url.searchParams.set("api_key", apiKey);
    const res = await doFetch(url.toString());
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, unknown>;
    return {
      plan_searches_left: typeof data.plan_searches_left === "number" ? data.plan_searches_left : undefined,
      this_month_usage: typeof data.this_month_usage === "number" ? data.this_month_usage : undefined,
      plan_monthly: typeof data.plan_monthly === "number" ? data.plan_monthly : undefined,
    };
  } catch {
    return null;
  }
}
