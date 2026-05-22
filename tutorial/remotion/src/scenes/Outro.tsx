import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Bullet, Reveal } from "../components/Scene";
import { arabicText, colors, fonts } from "../theme";

const STEPS = [
  ["01", "Install", "npm install"],
  ["02", "Key", "SERPAPI_KEY"],
  ["03", "Compare", "npm run dev"],
  ["04", "Results", "shared / unique"],
  ["05", "Ranks", "/track"],
  ["06", "Language", "AR / EN · ١٢٣"],
  ["07", "Tests", "npm test"],
  ["08", "Deploy", "build + start"],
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
          "radial-gradient(circle at 80% 20%, #173463 0%, #070d1a 54%, #04070f 100%)",
        color: colors.text,
        fontFamily: fonts.latin,
        padding: "64px 84px",
      }}
    >
      <div style={{ opacity, transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)` }}>
        <div style={{ fontSize: 18, letterSpacing: 4, color: colors.accent }}>
          RECAP · الخلاصة
        </div>
        <div style={{ fontSize: 58, fontWeight: 750, marginTop: 10 }}>
          A complete SerpApi application, in eight steps.
        </div>
        <div style={{ ...arabicText, fontSize: 30, color: colors.muted, marginTop: 8 }}>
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
            <Reveal key={number} delay={14 + index * 4} from="bottom">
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
                  <span style={{ fontFamily: fonts.mono, fontSize: 14, color: colors.accent }}>
                    {number}
                  </span>
                  <span style={{ fontSize: 13, color: colors.faint }}>step</span>
                </div>
                <div style={{ fontSize: 23, fontWeight: 600, marginTop: 10 }}>{title}</div>
                <div style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.muted, marginTop: 4 }}>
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
            <div style={{ fontSize: 16, letterSpacing: 2, color: colors.faint }}>REPOSITORY</div>
            <div style={{ fontFamily: fonts.mono, fontSize: 18, color: colors.text, marginTop: 6 }}>
              github.com/Sifr-Dev/daleel
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 16, letterSpacing: 2, color: colors.faint }}>READ NEXT</div>
            <Bullet>README.md · README.ar.md</Bullet>
            <Bullet>serpkit/README.md</Bullet>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
