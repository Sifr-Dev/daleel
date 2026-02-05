export type MarketCode = "eg" | "sa" | "ae" | "ma";

export interface Market {
  code: MarketCode;
  googleDomain: string;
  gl: string;
  hl: string;
  nameAr: string;
  nameEn: string;
}

export const MARKETS: Market[] = [
  { code: "eg", googleDomain: "google.com.eg", gl: "eg", hl: "ar", nameAr: "مصر", nameEn: "Egypt" },
  { code: "sa", googleDomain: "google.com.sa", gl: "sa", hl: "ar", nameAr: "السعودية", nameEn: "Saudi Arabia" },
  { code: "ae", googleDomain: "google.ae", gl: "ae", hl: "ar", nameAr: "الإمارات", nameEn: "UAE" },
  { code: "ma", googleDomain: "google.co.ma", gl: "ma", hl: "ar", nameAr: "المغرب", nameEn: "Morocco" },
];

export function getMarket(code: string): Market | undefined {
  return MARKETS.find((m) => m.code === code);
}
