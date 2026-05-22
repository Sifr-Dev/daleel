import React from "react";
import { Bullet, Reveal, Scene } from "../components/Scene";
import { CodeCard } from "../components/CodeCard";
import { colors } from "../theme";

export const SetKey: React.FC = () => (
  <Scene
    step={2}
    total={8}
    kicker="Step 02 · SERPAPI_KEY"
    kickerAr="الخطوة الثانية: مفتاح SerpApi"
    title="Keep the key server-side"
    titleAr="المفتاح يبقى على الخادم"
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
      <Reveal delay={10}>
        <CodeCard
          title=".env"
          lines={[
            { text: "cp .env.example .env", tone: "prompt" },
            { text: "SERPAPI_KEY=your_serpapi_key_here", tone: "command" },
            { text: "# never commit .env — it is gitignored", tone: "comment" },
            { text: "npm run dev", tone: "prompt" },
          ]}
        />
      </Reveal>
      <Reveal delay={34} from="left">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Bullet>The key is read only by server routes and never reaches the browser.</Bullet>
          <Bullet accent={colors.amber}>
            The free plan gives 250 searches a month. One compare uses four, cached for 24 hours.
          </Bullet>
          <Bullet accent={colors.green}>
            Without a key, <code style={{ fontFamily: "monospace" }}>npm run seed:demo</code>{" "}
            seeds the local SQLite database from saved fixtures.
          </Bullet>
        </div>
      </Reveal>
    </div>

    <Reveal delay={20} from="right" style={{ width: 380, flexShrink: 0 }}>
      <div
        style={{
          border: `1px solid ${colors.panelBorder}`,
          borderRadius: 18,
          padding: 26,
          background: "rgba(16, 28, 52, 0.6)",
        }}
      >
        <div style={{ fontSize: 17, letterSpacing: 3, color: colors.accent }}>SAFETY</div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <div style={{ fontSize: 34, fontFamily: "monospace", color: colors.green }}>server</div>
            <div style={{ fontSize: 16, color: colors.muted }}>reads SERPAPI_KEY</div>
          </div>
          <div style={{ height: 1, background: colors.panelBorder }} />
          <div>
            <div style={{ fontSize: 34, fontFamily: "monospace", color: colors.rose }}>browser</div>
            <div style={{ fontSize: 16, color: colors.muted }}>sees results only, never the key</div>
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
            ✕ do not commit .env
          </div>
        </div>
      </div>
    </Reveal>
  </Scene>
);
