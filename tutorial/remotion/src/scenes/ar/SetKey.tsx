import React from "react";
import { Bullet, Reveal, Scene } from "../../components/Scene";
import { CodeCard } from "../../components/CodeCard";
import { colors } from "../../theme";

export const SetKey: React.FC = () => (
  <Scene
    step={2}
    total={8}
    rtl
    kicker="الخطوة الثانية: مفتاح SerpApi"
    title="المفتاح يبقى على الخادم"
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
      <Reveal delay={10}>
        <CodeCard
          title=".env"
          lines={[
            { text: "cp .env.example .env", tone: "prompt" },
            { text: "SERPAPI_KEY=your_serpapi_key_here", tone: "command" },
            { text: "MONGODB_URI=mongodb+srv://...", tone: "command" },
            { text: "# لا ترفع .env — مستبعد في git", tone: "comment" },
            { text: "npm run dev", tone: "prompt" },
          ]}
        />
      </Reveal>
      <Reveal delay={34}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Bullet>تقرأ مسارات الخادم المفتاح فقط، ولا يصل إلى المتصفح أبدا.</Bullet>
          <Bullet accent={colors.amber}>الخطة المجانية تمنح 250 بحثا شهريا؛ المقارنة الواحدة تستهلك أربعة.</Bullet>
          <Bullet accent={colors.green}>
            النتائج تُخزن في MongoDB لمدة 24 ساعة، لذلك لا تتكرر التكلفة.
          </Bullet>
        </div>
      </Reveal>
    </div>

    <Reveal delay={20} style={{ width: 400, flexShrink: 0 }}>
      <div
        style={{
          border: `1px solid ${colors.panelBorder}`,
          borderRadius: 18,
          padding: 26,
          background: "rgba(16, 28, 52, 0.6)",
        }}
      >
        <div style={{ fontSize: 17, letterSpacing: 2, color: colors.accent }}>الأمان</div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <div dir="ltr" style={{ fontSize: 30, fontFamily: "monospace", color: colors.green }}>
              server
            </div>
            <div style={{ fontSize: 16, color: colors.muted }}>يقرأ SERPAPI_KEY وMONGODB_URI</div>
          </div>
          <div style={{ height: 1, background: colors.panelBorder }} />
          <div>
            <div dir="ltr" style={{ fontSize: 30, fontFamily: "monospace", color: colors.rose }}>
              browser
            </div>
            <div style={{ fontSize: 16, color: colors.muted }}>يرى النتائج فقط، لا المفتاح</div>
          </div>
          <div
            style={{
              marginTop: 8,
              padding: "10px 12px",
              borderRadius: 10,
              background: colors.rose + "1a",
              color: colors.rose,
              fontSize: 15,
            }}
          >
            ✕ لا ترفع .env إلى git
          </div>
        </div>
      </div>
    </Reveal>
  </Scene>
);
