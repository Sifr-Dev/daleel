import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Bullet, Reveal } from "../../components/Scene";
import { colors, fonts } from "../../theme";

const STEPS = [
  ["01", "التثبيت", "npm install"],
  ["02", "المفتاح", "SERPAPI_KEY"],
  ["03", "المقارنة", "npm run dev"],
  ["04", "النتائج", "مشتركة / حصرية"],
  ["05", "الترتيب", "/track"],
  ["06", "اللغة", "عربي / إنجليزي · ١٢٣"],
  ["07", "الاختبارات", "npm test"],
  ["08", "النشر", "Vercel + MongoDB"],
];

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 24 });
  const opacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 20% 20%, #173463 0%, #070d1a 54%, #04070f 100%)",
        color: colors.text,
        fontFamily: fonts.arabic,
        direction: "rtl",
        textAlign: "right",
        padding: "64px 84px",
      }}
    >
      <div style={{ opacity, transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)` }}>
        <div style={{ fontSize: 18, letterSpacing: 3, color: colors.accent }}>الخلاصة · RECAP</div>
        <div style={{ fontSize: 54, fontWeight: 700, marginTop: 10 }}>
          تطبيق SerpApi كامل، في ثماني خطوات.
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
            marginTop: 38,
          }}
        >
          {STEPS.map(([number, title, detail], index) => (
            <Reveal key={number} delay={14 + index * 4}>
              <div
                style={{
                  border: `1px solid ${colors.panelBorder}`,
                  borderRadius: 14,
                  padding: 18,
                  background: "rgba(16, 28, 52, 0.62)",
                  minHeight: 116,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span dir="ltr" style={{ fontFamily: fonts.mono, fontSize: 14, color: colors.accent }}>
                    {number}
                  </span>
                  <span style={{ fontSize: 13, color: colors.faint }}>خطوة</span>
                </div>
                <div style={{ fontSize: 23, fontWeight: 600, marginTop: 10 }}>{title}</div>
                <div dir="ltr" style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.muted, marginTop: 4 }}>
                  {detail}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: 60,
            marginTop: 40,
            paddingTop: 22,
            borderTop: `1px solid ${colors.panelBorder}`,
          }}
        >
          <div>
            <div style={{ fontSize: 16, letterSpacing: 2, color: colors.faint }}>المستودع</div>
            <div dir="ltr" style={{ fontFamily: fonts.mono, fontSize: 18, color: colors.text, marginTop: 6 }}>
              github.com/Sifr-Dev/daleel
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 16, letterSpacing: 2, color: colors.faint }}>اقرأ بعدها</div>
            <Bullet>README.md · README.ar.md</Bullet>
            <Bullet>serpkit/README.md</Bullet>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
