import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import {
  buildSearchUrl,
  searchGoogle,
  serpResponseSchema,
  localResultsOf,
} from "../lib/serpapi";
import { MARKETS } from "../lib/markets";

describe("buildSearchUrl", () => {
  it("sets engine, domain, gl, hl, device and num per market", () => {
    const eg = MARKETS[0];
    const url = new URL(buildSearchUrl({ query: "سعر الذهب", market: eg, apiKey: "test-key" }));
    expect(url.origin + url.pathname).toBe("https://serpapi.com/search.json");
    expect(url.searchParams.get("engine")).toBe("google");
    expect(url.searchParams.get("q")).toBe("سعر الذهب");
    expect(url.searchParams.get("google_domain")).toBe("google.com.eg");
    expect(url.searchParams.get("gl")).toBe("eg");
    expect(url.searchParams.get("hl")).toBe("ar");
    expect(url.searchParams.get("device")).toBe("desktop");
    expect(url.searchParams.get("num")).toBe("20");
  });

  it("uses each market's own domain and codes", () => {
    const expected: Record<string, [string, string]> = {
      eg: ["google.com.eg", "eg"],
      sa: ["google.com.sa", "sa"],
      ae: ["google.ae", "ae"],
      ma: ["google.co.ma", "ma"],
    };
    for (const m of MARKETS) {
      const url = new URL(buildSearchUrl({ query: "q", market: m, apiKey: "k" }));
      expect(url.searchParams.get("google_domain")).toBe(expected[m.code][0]);
      expect(url.searchParams.get("gl")).toBe(expected[m.code][1]);
      expect(url.searchParams.get("hl")).toBe("ar");
    }
  });
});

describe("serpResponseSchema", () => {
  it("parses a saved response fixture", () => {
    const raw = JSON.parse(
      fs.readFileSync(path.join(__dirname, "fixtures", "gold-sa.json"), "utf8")
    );
    const parsed = serpResponseSchema.parse(raw);
    expect(parsed.organic_results.length).toBeGreaterThan(0);
    expect(parsed.organic_results[0].position).toBe(1);
    expect(parsed.ads).toHaveLength(2);
    expect(parsed.related_questions[0].question).toBeTruthy();
  });

  it("defaults missing blocks to empty arrays", () => {
    const parsed = serpResponseSchema.parse({ organic_results: [] });
    expect(parsed.ads).toEqual([]);
    expect(parsed.related_searches).toEqual([]);
    expect(localResultsOf(parsed)).toEqual([]);
  });

  it("accepts local_results as a places object", () => {
    const parsed = serpResponseSchema.parse({
      organic_results: [],
      local_results: { places: [{ title: "سوق الذهب" }] },
    });
    expect(localResultsOf(parsed)).toHaveLength(1);
  });
});

describe("searchGoogle", () => {
  it("fetches and parses through the injected fetch", async () => {
    const raw = JSON.parse(
      fs.readFileSync(path.join(__dirname, "fixtures", "gold-ma.json"), "utf8")
    );
    let calledUrl = "";
    const res = await searchGoogle(
      { query: "سعر الذهب اليوم", market: MARKETS[3], apiKey: "test-key" },
      async (url: string) => {
        calledUrl = url;
        return { ok: true, status: 200, json: async () => raw };
      }
    );
    expect(new URL(calledUrl).searchParams.get("google_domain")).toBe("google.co.ma");
    expect(res.organic_results.length).toBeGreaterThan(0);
  });

  it("throws on a non-200 response", async () => {
    await expect(
      searchGoogle(
        { query: "q", market: MARKETS[0], apiKey: "bad" },
        async () => ({ ok: false, status: 401, json: async () => ({}) })
      )
    ).rejects.toThrow("401");
  });
});
