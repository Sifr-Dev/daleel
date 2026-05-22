import React from "react";
import { Bullet, Reveal, Scene } from "../components/Scene";
import { CodeCard } from "../components/CodeCard";
import { colors } from "../theme";

export const Tests: React.FC = () => (
  <Scene
    step={7}
    total={8}
    kicker="Step 07 · Tests & contracts"
    kickerAr="الخطوة السابعة: الاختبارات والعقود"
    title="Fixtures, typecheck, and serpkit"
    titleAr="ردود محفوظة، فحص أنواع، وعقود serpkit"
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
      <Reveal delay={8}>
        <CodeCard
          title="daleel"
          lines={[
            { text: "npm test", tone: "prompt" },
            { text: "✓ 26 tests across 4 files", tone: "output" },
            { text: "npm run typecheck", tone: "prompt" },
            { text: "tsc --noEmit clean", tone: "output" },
            { text: "npm run build", tone: "prompt" },
            { text: "✓ production build succeeds", tone: "output" },
          ]}
          perLine={5}
        />
      </Reveal>
      <Reveal delay={40} from="left">
        <Bullet accent={colors.amber}>
          Tests use saved SerpApi responses, not the live API. No key required.
        </Bullet>
      </Reveal>
    </div>

    <div style={{ width: 560, flexShrink: 0, display: "flex", flexDirection: "column", gap: 18 }}>
      <Reveal delay={20} from="right">
        <CodeCard
          title="serpkit / verify"
          lines={[
            { text: "./verify/run_all.sh", tone: "prompt" },
            { text: "== runners: go rust ts ruby csharp", tone: "output" },
            { text: "== mutation gates: 6/6 caught", tone: "output" },
            { text: "== claims: all backed", tone: "output" },
          ]}
          perLine={6}
        />
      </Reveal>
      <Reveal delay={46} from="right">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Bullet accent={colors.green}>
            19-case contract, five runners, six deliberate mutants.
          </Bullet>
          <Bullet>
            <code style={{ fontFamily: "monospace" }}>npm run live-check</code> is the only
            live path; it needs SERPAPI_KEY and is not part of CI.
          </Bullet>
        </div>
      </Reveal>
    </div>
  </Scene>
);
