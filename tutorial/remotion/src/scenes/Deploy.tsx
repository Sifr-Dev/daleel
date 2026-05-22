import React from "react";
import { Bullet, Reveal, Scene } from "../components/Scene";
import { CodeCard } from "../components/CodeCard";
import { colors } from "../theme";

const CHECKLIST = [
  ["Host", "a Node server or container with a persistent disk"],
  ["Build", "npm ci && npm run build"],
  ["Start", "npm run start (or a process manager)"],
  ["Env", "set SERPAPI_KEY in the host, never in git"],
  ["Data", "mount data/ so SQLite survives restarts"],
];

export const Deploy: React.FC = () => (
  <Scene
    step={8}
    total={8}
    kicker="Step 08 · Deploy"
    kickerAr="الخطوة الثامنة: النشر"
    title="Ship it — not done yet"
    titleAr="النشر لم يتم بعد"
    accent={colors.amber}
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
      <Reveal delay={8}>
        <CodeCard
          title="deploy"
          lines={[
            { text: "npm ci", tone: "prompt" },
            { text: "npm run build", tone: "prompt" },
            { text: "SERPAPI_KEY=... npm run start", tone: "prompt" },
            { text: "# keep data/ on a persistent volume", tone: "comment" },
          ]}
        />
      </Reveal>
      <Reveal delay={34} from="left">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Bullet accent={colors.amber}>
            Deployment has not been done: the domain and target are still undecided.
          </Bullet>
          <Bullet accent={colors.rose}>
            On a serverless host the filesystem is ephemeral, so SQLite needs Turso,
            Postgres, or a mounted volume instead.
          </Bullet>
          <Bullet accent={colors.green}>
            Keep SERPAPI_KEY in the host&apos;s secret store and confirm the free-plan budget.
          </Bullet>
        </div>
      </Reveal>
    </div>

    <Reveal delay={20} from="right" style={{ width: 560, flexShrink: 0 }}>
      <div
        style={{
          border: `1px solid ${colors.panelBorder}`,
          borderRadius: 18,
          padding: 26,
          background: "rgba(16, 28, 52, 0.6)",
        }}
      >
        <div style={{ fontSize: 17, letterSpacing: 3, color: colors.amber }}>
          PRE-DEPLOY CHECKLIST
        </div>
        <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 16 }}>
          {CHECKLIST.map(([key, value], index) => (
            <div key={key} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <span
                style={{
                  width: 24,
                  height: 24,
                  flexShrink: 0,
                  borderRadius: 7,
                  border: `1px solid ${index < 4 ? colors.green : colors.amber}`,
                  color: index < 4 ? colors.green : colors.amber,
                  display: "grid",
                  placeItems: "center",
                  fontSize: 14,
                  fontFamily: "monospace",
                }}
              >
                {index < 4 ? "✓" : "…"}
              </span>
              <div>
                <div style={{ fontSize: 17, color: colors.text }}>{key}</div>
                <div style={{ fontSize: 15, color: colors.muted }}>{value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  </Scene>
);
