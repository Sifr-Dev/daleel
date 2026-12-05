import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { alignResults, domainOf } from "../lib/compare";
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

describe("domainOf", () => {
  it("strips www and path", () => {
    expect(domainOf("https://www.youm7.com/story/1")).toBe("youm7.com");
  });
  it("keeps subdomains other than www", () => {
    expect(domainOf("https://sa.investing.com/currencies/xau-usd")).toBe("sa.investing.com");
  });
  it("returns the input for an invalid URL", () => {
    expect(domainOf("not-a-url")).toBe("not-a-url");
  });
});

describe("alignResults", () => {
  const rows = alignResults(perMarket);

  it("marks shared results with a position in every market", () => {
    const sharedRow = rows.find((r) => r.link === "https://www.goldpricetoday.com/ar/gold-prices");
    expect(sharedRow).toBeDefined();
    expect(sharedRow!.marketCount).toBe(4);
    expect(sharedRow!.positions.eg).toBe(1);
    expect(sharedRow!.positions.sa).toBe(1);
    expect(sharedRow!.positions.ae).toBe(1);
    expect(sharedRow!.positions.ma).toBe(1);
  });

  it("marks market-unique results with one position and three misses", () => {
    const youm7 = rows.find((r) => r.domain === "youm7.com");
    expect(youm7).toBeDefined();
    expect(youm7!.marketCount).toBe(1);
    expect(youm7!.positions.eg).toBe(2);
    expect(youm7!.positions.sa).toBeNull();
    expect(youm7!.positions.ae).toBeNull();
    expect(youm7!.positions.ma).toBeNull();
  });

  it("sorts shared results ahead of unique ones", () => {
    for (let i = 1; i < rows.length; i++) {
      expect(rows[i - 1].marketCount).toBeGreaterThanOrEqual(rows[i].marketCount);
    }
  });

  it("contains one row per distinct link", () => {
    const links = rows.map((r) => r.link);
    expect(new Set(links).size).toBe(links.length);
    expect(rows.length).toBe(3 + 2 * 4);
  });
});
