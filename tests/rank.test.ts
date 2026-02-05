import { describe, it, expect } from "vitest";
import { findPosition, normalizeDomain } from "../lib/rank";

const results = [
  { position: 1, link: "https://www.goldpricetoday.com/ar/gold" },
  { position: 2, link: "https://sa.investing.com/currencies/xau-usd" },
  { position: 5, link: "https://blog.youm7.com/post/1" },
  { position: 8, link: "https://www.youm7.com/story/2" },
];

describe("normalizeDomain", () => {
  it("strips protocol, path and www", () => {
    expect(normalizeDomain("https://www.Youm7.com/story/")).toBe("youm7.com");
  });
  it("handles a bare domain", () => {
    expect(normalizeDomain("Investing.com")).toBe("investing.com");
  });
});

describe("findPosition", () => {
  it("finds the exact host", () => {
    expect(findPosition(results, "goldpricetoday.com")).toBe(1);
  });
  it("matches a subdomain of the target", () => {
    expect(findPosition(results, "investing.com")).toBe(2);
    expect(findPosition(results, "youm7.com")).toBe(5);
  });
  it("does not match a different domain with the target as suffix", () => {
    expect(findPosition(results, "m7.com")).toBeNull();
  });
  it("returns null when the domain is absent", () => {
    expect(findPosition(results, "example.org")).toBeNull();
  });
});
