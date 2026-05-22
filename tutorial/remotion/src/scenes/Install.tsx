import React from "react";
import { Bullet, Reveal, Scene } from "../components/Scene";
import { CodeCard } from "../components/CodeCard";
import { colors } from "../theme";

export const Install: React.FC = () => (
  <Scene
    step={1}
    total={8}
    kicker="Step 01 · Install"
    kickerAr="الخطوة الأولى: التثبيت"
    title="Clone and install"
    titleAr="استنسخ المشروع وثبّت الحزم"
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
      <Reveal delay={10}>
        <CodeCard
          title="terminal"
          lines={[
            { text: "git clone https://github.com/Sifr-Dev/daleel.git", tone: "prompt" },
            { text: "cd daleel", tone: "prompt" },
            { text: "npm install", tone: "prompt" },
            { text: "Node 20+ required", tone: "comment" },
          ]}
        />
      </Reveal>
      <Reveal delay={32} from="left">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Bullet>Next.js 16 App Router, TypeScript, better-sqlite3 and zod.</Bullet>
          <Bullet>Install runs offline-friendly from the committed lockfile.</Bullet>
          <Bullet accent={colors.amber}>
            No API key is needed just to explore the UI with the saved demo data.
          </Bullet>
        </div>
      </Reveal>
    </div>

    <Reveal delay={22} from="right" style={{ width: 360, flexShrink: 0 }}>
      <div
        style={{
          border: `1px solid ${colors.panelBorder}`,
          borderRadius: 18,
          padding: 26,
          background: "rgba(16, 28, 52, 0.6)",
        }}
      >
        <div style={{ fontSize: 17, letterSpacing: 3, color: colors.accent }}>
          WHAT YOU GET
        </div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            ["app/", "dashboard + routes"],
            ["lib/", "SerpApi client + cache"],
            ["tests/", "fixture-backed tests"],
            ["serpkit/", "contract suite"],
            ["tutorial/", "this video project"],
          ].map(([path, label]) => (
            <div key={path} style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
              <span style={{ fontFamily: "monospace", fontSize: 18, color: colors.text }}>{path}</span>
              <span style={{ fontSize: 16, color: colors.muted, textAlign: "right" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  </Scene>
);
