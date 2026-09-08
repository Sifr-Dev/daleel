import React from "react";
import { Bullet, Reveal, Scene } from "../../components/Scene";
import { CodeCard } from "../../components/CodeCard";
import { colors } from "../../theme";

export const Tests: React.FC = () => (
  <Scene
    step={7}
    total={8}
    rtl
    kicker="الخطوة السابعة: الاختبارات والعقود"
    title="ردود محفوظة وفحص أنواع وعقود"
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
      <Reveal delay={40}>
        <Bullet accent={colors.amber}>الاختبارات تستخدم ردود SerpApi محفوظة، بلا شبكة وبلا مفتاح.</Bullet>
      </Reveal>
    </div>

    <div style={{ width: 560, flexShrink: 0, display: "flex", flexDirection: "column", gap: 18 }}>
      <Reveal delay={20}>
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
      <Reveal delay={46}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Bullet accent={colors.green}>عقد من 19 حالة، وخمسة مشغلات، وستة كائنات معطلة عمدا.</Bullet>
          <Bullet>
            <code dir="ltr" style={{ fontFamily: "monospace" }}>
              npm run live-check
            </code>{" "}
            هو المسار الحي الوحيد، ويحتاج SERPAPI_KEY ولا يعمل في CI.
          </Bullet>
        </div>
      </Reveal>
    </div>
  </Scene>
);
