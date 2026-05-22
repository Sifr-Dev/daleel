import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { arabicText, card, colors, fonts } from "../theme";

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export const toNumerals = (value: number, arabic: boolean): string =>
  arabic
    ? String(value)
        .split("")
        .map((digit) => ARABIC_DIGITS[Number(digit)] ?? digit)
        .join("")
    : String(value);

type MarketColumn = {
  code: string;
  name: string;
  nameAr: string;
  results: { domain: string; shared: boolean }[];
};

const MARKETS: MarketColumn[] = [
  {
    code: "EG",
    name: "Egypt",
    nameAr: "مصر",
    results: [
      { domain: "goldprice.org", shared: true },
      { domain: "almasryalyoum.com", shared: false },
      { domain: "wikipedia.org", shared: true },
    ],
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    nameAr: "السعودية",
    results: [
      { domain: "goldprice.org", shared: true },
      { domain: "argaam.com", shared: false },
      { domain: "wikipedia.org", shared: true },
    ],
  },
  {
    code: "AE",
    name: "UAE",
    nameAr: "الإمارات",
    results: [
      { domain: "goldprice.org", shared: true },
      { domain: "khaleejtimes.com", shared: false },
      { domain: "wikipedia.org", shared: true },
    ],
  },
  {
    code: "MA",
    name: "Morocco",
    nameAr: "المغرب",
    results: [
      { domain: "goldprice.org", shared: true },
      { domain: "le360.ma", shared: false },
      { domain: "wikipedia.org", shared: true },
    ],
  },
];

export const ComparePreview: React.FC<{
  arabicNumerals?: boolean;
  english?: boolean;
  query?: string;
  scale?: number;
}> = ({
  arabicNumerals = false,
  english = false,
  query = "سعر الذهب اليوم",
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const direction = english ? "ltr" : "rtl";
  const label = (market: MarketColumn) => (english ? market.name : market.nameAr);

  return (
    <div
      style={{
        ...card,
        padding: 26,
        direction,
        transform: `scale(${scale})`,
        transformOrigin: english ? "left center" : "right center",
        width: 1000,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
        }}
      >
        <div
          style={{
            fontFamily: fonts.arabic,
            fontSize: 26,
            color: colors.text,
            direction: "rtl",
          }}
        >
          {query}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {(english ? ["Organic", "Ads", "Local", "PAA"] : ["عضوي", "إعلانات", "محلي", "أسئلة"]).map(
            (tab, index) => (
              <span
                key={tab}
                style={{
                  padding: "6px 13px",
                  borderRadius: 999,
                  fontSize: 15,
                  color: index === 0 ? colors.bg : colors.muted,
                  background: index === 0 ? colors.accent : "rgba(255,255,255,0.05)",
                  fontFamily: english ? fonts.latin : fonts.arabic,
                }}
              >
                {tab}
              </span>
            ),
          )}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {MARKETS.map((market, marketIndex) => {
          const enter = interpolate(
            frame,
            [8 + marketIndex * 6, 18 + marketIndex * 6],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          return (
            <div
              key={market.code}
              style={{
                opacity: enter,
                transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`,
                background: "rgba(5, 10, 22, 0.5)",
                border: `1px solid ${colors.panelBorder}`,
                borderRadius: 14,
                padding: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 10,
                  paddingBottom: 8,
                  borderBottom: `1px solid ${colors.panelBorder}`,
                }}
              >
                <span
                  style={{
                    fontFamily: english ? fonts.latin : fonts.arabic,
                    fontSize: 19,
                    color: colors.text,
                  }}
                >
                  {label(market)}
                </span>
                <span style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.faint }}>
                  {market.code}
                </span>
              </div>
              {market.results.map((result, index) => (
                <div
                  key={result.domain}
                  style={{
                    display: "flex",
                    gap: 8,
                    alignItems: "center",
                    marginBottom: 8,
                    fontSize: 14,
                    color: result.shared ? colors.text : colors.amber,
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      flexShrink: 0,
                      borderRadius: 7,
                      display: "grid",
                      placeItems: "center",
                      fontFamily: fonts.mono,
                      fontSize: 12,
                      color: result.shared ? colors.accent : colors.amber,
                      background: result.shared ? colors.accentSoft : colors.amberSoft,
                    }}
                  >
                    {toNumerals(index + 1, arabicNumerals)}
                  </span>
                  <span
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      direction: "ltr",
                    }}
                  >
                    {result.domain}
                  </span>
                </div>
              ))}
              <div
                style={{
                  marginTop: 4,
                  fontSize: 12,
                  color: colors.faint,
                  fontFamily: fonts.mono,
                }}
              >
                {english ? "3 of 20 results" : "٣ من ٢٠ نتيجة"}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          gap: 18,
          marginTop: 16,
          fontSize: 13,
          color: colors.muted,
          fontFamily: english ? fonts.latin : fonts.arabic,
          direction,
        }}
      >
        <span style={{ color: colors.accent }}>● {english ? "shared" : "مشترك"}</span>
        <span style={{ color: colors.amber }}>● {english ? "unique to market" : "حصري لسوق"}</span>
        <span style={{ marginInlineStart: "auto" }}>
          {english ? "Aligned side by side" : "مصفوفة جنبا إلى جنب"}
        </span>
      </div>
    </div>
  );
};
