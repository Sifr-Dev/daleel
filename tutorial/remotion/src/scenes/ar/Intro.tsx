import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts } from "../../theme";
import { Reveal } from "../../components/Scene";

const MARKETS = ["مصر", "السعودية", "الإمارات", "المغرب"];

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
        fontFamily: fonts.arabic,
        direction: "rtl",
        textAlign: "right",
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
          left: -180,
          transform: `scale(${0.8 + glow * 0.2})`,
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
        <div style={{ fontSize: 21, letterSpacing: 4, color: colors.muted }}>دليل · DALEEL</div>
      </div>

      <div style={{ marginTop: 96, maxWidth: 1300 }}>
        <Reveal delay={6}>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 2,
              color: colors.accent,
              marginBottom: 18,
            }}
          >
            درس عملي على SerpApi · ثماني خطوات
          </div>
        </Reveal>
        <Reveal delay={14}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.25 }}>
            استعلام عربي واحد.
            <br />
            أربعة أسواق من جوجل.
          </div>
        </Reveal>
        <Reveal delay={24}>
          <div style={{ fontSize: 38, color: colors.muted, marginTop: 24, maxWidth: 1100 }}>
            تطبيق SerpApi كامل: مقارنة، متتبع ترتيب، مخزن MongoDB، اختبارات، ومجموعة عقود.
          </div>
        </Reveal>
      </div>

      <div style={{ display: "flex", gap: 18, marginTop: 56 }}>
        {MARKETS.map((market, index) => (
          <Reveal key={market} delay={34 + index * 5}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 18px",
                borderRadius: 14,
                border: `1px solid ${colors.panelBorder}`,
                background: "rgba(16, 28, 52, 0.7)",
                fontSize: 22,
              }}
            >
              {market}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={56} style={{ marginTop: "auto" }}>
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
          <span>ليس عرضا تعليميا · تطبيق كامل</span>
          <span dir="ltr">github.com/Sifr-Dev/daleel</span>
        </div>
      </Reveal>
    </AbsoluteFill>
  );
};
