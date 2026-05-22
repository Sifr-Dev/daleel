import React from "react";
import { Bullet, Reveal, Scene } from "../components/Scene";
import { CodeCard } from "../components/CodeCard";
import { arabicText, card, colors, fonts } from "../theme";

const MARKETS = ["مصر", "السعودية", "الإمارات", "المغرب"];

export const RunCompare: React.FC = () => (
  <Scene
    step={3}
    total={8}
    kicker="Step 03 · Compare"
    kickerAr="الخطوة الثالثة: شغّل المقارنة"
    title="Run one query across four markets"
    titleAr="استعلام واحد عبر أربعة أسواق"
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
      <Reveal delay={8}>
        <CodeCard
          title="terminal"
          lines={[
            { text: "npm run dev", tone: "prompt" },
            { text: "▲ Next.js ready on http://localhost:3000", tone: "output" },
            { text: "# type an Arabic query, then press compare", tone: "comment" },
          ]}
        />
      </Reveal>
      <Reveal delay={32} from="left">
        <Bullet>Each compare fires four requests in parallel: eg, sa, ae, ma.</Bullet>
        <div style={{ height: 10 }} />
        <Bullet accent={colors.amber}>
          Every result is cached per (query, market) for 24 hours.
        </Bullet>
      </Reveal>
    </div>

    <Reveal delay={18} from="right" style={{ width: 480, flexShrink: 0 }}>
      <div style={{ ...card, padding: 24 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
          }}
        >
          <span style={{ fontSize: 17, color: colors.faint, letterSpacing: 2 }}>DALEEL · دليل</span>
          <span
            style={{
              fontSize: 14,
              color: colors.accent,
              background: colors.accentSoft,
              padding: "4px 10px",
              borderRadius: 999,
            }}
          >
            AR
          </span>
        </div>

        <div
          style={{
            background: "rgba(5, 10, 22, 0.6)",
            border: `1px solid ${colors.panelBorder}`,
            borderRadius: 12,
            padding: "14px 16px",
            ...arabicText,
            fontSize: 24,
            color: colors.text,
          }}
        >
          سعر الذهب اليوم
          <span style={{ color: colors.accent }}>|</span>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
          {MARKETS.map((market) => (
            <span
              key={market}
              style={{
                fontFamily: fonts.arabic,
                fontSize: 16,
                color: colors.muted,
                border: `1px solid ${colors.panelBorder}`,
                borderRadius: 999,
                padding: "5px 12px",
              }}
            >
              {market}
            </span>
          ))}
        </div>

        <div
          style={{
            marginTop: 18,
            padding: "13px 0",
            textAlign: "center",
            borderRadius: 12,
            background: colors.accent,
            color: colors.bg,
            fontWeight: 700,
            fontSize: 19,
            fontFamily: fonts.arabic,
          }}
        >
          قارن الآن · Compare
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 14,
            color: colors.faint,
            textAlign: "center",
          }}
        >
          4 searches · num=20 · device=desktop
        </div>
      </div>
    </Reveal>
  </Scene>
);
