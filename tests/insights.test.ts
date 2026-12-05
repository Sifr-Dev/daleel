import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { computeInsights } from "../lib/insights";
import { serpResponseSchema, type SerpResponse } from "../lib/serpapi";
import type { MarketCode } from "../lib/markets";

function loadFixture(code: MarketCode): SerpResponse {
  const raw = fs.readFileSync(path.join(__dirname, "fixtures", `gold-${code}.json`), "utf8");
  return serpResponseSchema.parse(JSON.parse(raw));
}

const perMarket = {
  eg: loadFixture("eg"),
  sa: loadFixture("sa"),
  ae: loadFixture("ae"),
  ma: loadFixture("ma"),
};

const insights = computeInsights(perMarket);

describe("computeInsights", () => {
  it("finds domains shared by all four markets", () => {
    expect(insights.sharedDomains).toContain("goldpricetoday.com");
    expect(insights.sharedDomains).toContain("sa.investing.com");
    expect(insights.sharedDomains).toContain("almasryalyoum.com");
    expect(insights.sharedDomains).toHaveLength(3);
  });

  it("finds domains unique to each market", () => {
    expect(insights.uniqueDomains.eg).toEqual(["youm7.com", "masrawy.com"]);
    expect(insights.uniqueDomains.sa).toEqual(["argaam.com", "mubasher.info"]);
    expect(insights.uniqueDomains.ae).toEqual(["khaleejtimes.com", "emaratalyoum.com"]);
    expect(insights.uniqueDomains.ma).toEqual(["hespress.com", "medias24.com"]);
  });

  it("keeps ads per market with domains", () => {
    expect(insights.ads.eg).toHaveLength(1);
    expect(insights.ads.sa).toHaveLength(2);
    expect(insights.ads.ma).toHaveLength(0);
    expect(insights.ads.sa[0].domain).toBe("goldstore-sa.example");
  });

  it("marks questions that appear in only one market as unique", () => {
    const egQuestions = insights.peopleAlsoAsk.eg;
    const sharedQ = egQuestions.find((q) => q.question === "كم سعر جرام الذهب عيار 21 اليوم؟");
    const uniqueQ = egQuestions.find((q) => q.question === "هل ينزل سعر الذهب الفترة الجاية؟");
    expect(sharedQ!.unique).toBe(false);
    expect(uniqueQ!.unique).toBe(true);
  });

  it("extracts related searches per market", () => {
    expect(insights.relatedSearches.ma).toContain("ثمن الذهب بالدرهم");
    expect(insights.relatedSearches.eg).toHaveLength(3);
  });

  it("extracts the local pack where present", () => {
    expect(insights.localPack.eg).toHaveLength(2);
    expect(insights.localPack.ae).toHaveLength(0);
    expect(insights.localPack.eg[0].title).toContain("الصاغة");
  });
});
