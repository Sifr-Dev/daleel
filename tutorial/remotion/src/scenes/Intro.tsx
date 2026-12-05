import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { arabicText, colors, fonts } from "../theme";
import { Reveal } from "../components/Scene";

const MARKETS = [
  { code: "EG", en: "Egypt", ar: "مصر" },
  { code: "SA", en: "Saudi Arabia", ar: "السعودية" },
  { code: "AE", en: "UAE", ar: "الإمارات" },
  { code: "MA", en: "Morocco", ar: "المغرب" },
];

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = spring({ frame, fps, config: { damping: 200, stiffness: 40 } });
  const drift = interpolate(frame, [0, 150], [0, -30]);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 18%, #173463 0%, #070d1a 52%, #04070f 100%)",
        color: colors.text,
        fontFamily: fonts.latin,
        padding: "70px 86px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          borderRadius: 999,
          border: "1px solid rgba(79, 209, 197, 0.18)",
          top: 140 + drift,
          right: -180,
          transform: `scale(${0.8 + glow * 0.2})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          borderRadius: 999,
          border: "1px dashed rgba(246, 193, 119, 0.16)",
          bottom: -120,
          left: -80 + drift,
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 14,
            background: colors.accent,
            color: colors.bg,
            display: "grid",
            placeItems: "center",
            fontFamily: fonts.arabic,
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          د
        </div>
        <div style={{ fontSize: 21, letterSpacing: 5, color: colors.muted }}>
          DALEEL
        </div>
      </div>

      <div style={{ marginTop: 96, maxWidth: 1180 }}>
        <Reveal delay={6} from="bottom">
          <div
            style={{
              fontSize: 20,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: colors.accent,
              marginBottom: 18,
            }}
          >
            SerpApi tutorial · ٨ خطوات
          </div>
        </Reveal>
        <Reveal delay={14} from="bottom">
          <div style={{ fontSize: 84, fontWeight: 750, lineHeight: 1.02 }}>
            One Arabic query.
            <br />
            Four Google markets.
          </div>
        </Reveal>
        <Reveal delay={24} from="bottom">
          <div
            style={{
              ...arabicText,
              fontSize: 42,
              color: colors.muted,
              marginTop: 24,
              maxWidth: 900,
            }}
          >
            استعلام عربي واحد، أربعة أسواق، في تطبيق SerpApi كامل.
          </div>
        </Reveal>
      </div>

      <div style={{ display: "flex", gap: 18, marginTop: 56 }}>
        {MARKETS.map((market, index) => (
          <Reveal key={market.code} delay={34 + index * 5} from="bottom">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 18px",
                borderRadius: 14,
                border: `1px solid ${colors.panelBorder}`,
                background: "rgba(16, 28, 52, 0.7)",
              }}
            >
              <span
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 14,
                  color: colors.accent,
                  background: colors.accentSoft,
                  padding: "3px 8px",
                  borderRadius: 6,
                }}
              >
                {market.code}
              </span>
              <span style={{ fontFamily: fonts.arabic, fontSize: 22 }}>{market.ar}</span>
              <span style={{ fontSize: 16, color: colors.faint }}>{market.en}</span>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={56} from="bottom" style={{ marginTop: "auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1px solid ${colors.panelBorder}`,
            paddingTop: 18,
            color: colors.faint,
            fontSize: 17,
          }}
        >
          <span>Not a tutorial demo · complete application</span>
          <span>github.com/Sifr-Dev/daleel</span>
        </div>
      </Reveal>
    </AbsoluteFill>
  );
};
