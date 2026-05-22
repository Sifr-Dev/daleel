import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Bullet, Reveal, Scene } from "../components/Scene";
import { arabicText, card, colors, fonts } from "../theme";

const SERIES = [
  { code: "EG", name: "Egypt", color: colors.accent, bars: [8, 7, 6, 5, 6, 4, 5, 3] },
  { code: "SA", name: "Saudi Arabia", color: colors.amber, bars: [12, 11, 9, 10, 8, 8, 7, 7] },
  { code: "AE", name: "UAE", color: colors.green, bars: [6, 6, 5, 4, 4, 3, 4, 2] },
  { code: "MA", name: "Morocco", color: colors.rose, bars: [14, 13, 13, 12, 11, 9, 10, 9] },
];

export const RankTracker: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Scene
      step={5}
      total={8}
      kicker="Step 05 · Rank tracker"
      kickerAr="الخطوة الخامسة: متتبع الترتيب"
      title="Track a domain over time"
      titleAr="تتبع دومين عبر الزمن"
    >
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
        <Reveal delay={8}>
          <Bullet>Open <code style={{ fontFamily: "monospace" }}>/track</code> and add a keyword plus a domain.</Bullet>
        </Reveal>
        <Reveal delay={16}>
          <Bullet>Press <b>Check now</b>; Daleel records one organic position per market.</Bullet>
        </Reveal>
        <Reveal delay={24}>
          <Bullet accent={colors.amber}>
            History stays in the local SQLite database and renders a chart per country.
          </Bullet>
        </Reveal>
        <Reveal delay={34}>
          <Bullet accent={colors.green}>
            Checks are on demand, so they stay inside the free-plan budget.
          </Bullet>
        </Reveal>
      </div>

      <Reveal delay={18} from="right" style={{ width: 760, flexShrink: 0 }}>
        <div style={{ ...card, padding: 26 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ ...arabicText, fontSize: 26, color: colors.text }}>
                سعر الذهب اليوم
              </div>
              <div style={{ fontFamily: fonts.mono, fontSize: 16, color: colors.faint, marginTop: 4 }}>
                wikipedia.org
              </div>
            </div>
            <span
              style={{
                padding: "9px 16px",
                borderRadius: 10,
                background: colors.accent,
                color: colors.bg,
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              Check now
            </span>
          </div>

          <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 18 }}>
            {SERIES.map((series, seriesIndex) => (
              <div key={series.code} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 126, flexShrink: 0 }}>
                  <div style={{ fontSize: 16, color: colors.text }}>{series.name}</div>
                  <div style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.faint }}>
                    {series.code}
                  </div>
                </div>
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 7,
                    height: 62,
                    borderBottom: `1px solid ${colors.panelBorder}`,
                  }}
                >
                  {series.bars.map((value, index) => {
                    const reveal = interpolate(
                      frame,
                      [16 + seriesIndex * 5 + index * 3, 28 + seriesIndex * 5 + index * 3],
                      [0, 1],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                    );
                    const height = (value / 14) * 54;
                    return (
                      <div
                        key={index}
                        style={{
                          flex: 1,
                          height: height * reveal,
                          borderRadius: "4px 4px 0 0",
                          background: series.color,
                          opacity: 0.35 + (index / series.bars.length) * 0.65,
                        }}
                      />
                    );
                  })}
                </div>
                <div
                  style={{
                    width: 58,
                    textAlign: "right",
                    fontFamily: fonts.mono,
                    fontSize: 15,
                    color: series.color,
                    flexShrink: 0,
                  }}
                >
                  #{series.bars[series.bars.length - 1]}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 20,
              display: "flex",
              justifyContent: "space-between",
              fontSize: 13,
              color: colors.faint,
              fontFamily: fonts.mono,
            }}
          >
            <span>8 checks</span>
            <span>rank 1 = top</span>
          </div>
        </div>
      </Reveal>
    </Scene>
  );
};
