import React from "react";
import { Bullet, Reveal, Scene } from "../components/Scene";
import { CodeCard } from "../components/CodeCard";
import { colors } from "../theme";

const CHECKLIST = [
  ["Host", "Vercel with a shared MongoDB store"],
  ["Build", "npm ci && npm run build"],
  ["Secrets", "SERPAPI_KEY and MONGODB_URI in Vercel"],
  ["Data", "Atlas user with readWrite on the daleel database"],
  ["Domain", "CNAME registered for the custom hostname"],
];

export const Deploy: React.FC = () => (
  <Scene
    step={8}
    total={8}
    kicker="Step 08 · Deploy"
    title="Ship it"
    accent={colors.green}
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
      <Reveal delay={8}>
        <CodeCard
          title="deploy"
          lines={[
            { text: "npm ci", tone: "prompt" },
            { text: "npm run build", tone: "prompt" },
            { text: "vercel --prod --yes --name daleel", tone: "prompt" },
            { text: "# secrets live in Vercel, never in git", tone: "comment" },
          ]}
        />
      </Reveal>
      <Reveal delay={34}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Bullet accent={colors.green}>
            Deployed on Vercel. MongoDB keeps results across serverless invocations.
          </Bullet>
          <Bullet accent={colors.amber}>
            A local SQLite file will not survive on a serverless host; use a shared database.
          </Bullet>
          <Bullet accent={colors.rose}>
            Keep the SerpApi key in Vercel secrets, never in the repository.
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
        <div style={{ fontSize: 17, letterSpacing: 3, color: colors.green }}>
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
