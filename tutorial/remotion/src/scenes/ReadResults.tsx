import React from "react";
import { Bullet, Reveal, Scene } from "../components/Scene";
import { ComparePreview } from "../components/ComparePreview";
import { colors } from "../theme";

export const ReadResults: React.FC = () => (
  <Scene
    step={4}
    total={8}
    kicker="Step 04 · Read results"
    kickerAr="الخطوة الرابعة: اقرأ النتائج"
    title="Aligned, shared, and unique"
    titleAr="مصفوفة، مشتركة، وحصرية"
  >
    <Reveal delay={12} from="left" style={{ flexShrink: 0 }}>
      <ComparePreview scale={0.92} />
    </Reveal>

    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
      <Reveal delay={8}>
        <div style={{ fontSize: 24, color: colors.muted, lineHeight: 1.5 }}>
          The compare view aligns the same position across all four markets and marks what
          each market sees that the others do not.
        </div>
      </Reveal>
      <Reveal delay={24} from="left">
        <Bullet accent={colors.accent}>
          <b style={{ color: colors.accent }}>Shared</b> results appear in every market at a
          stable row.
        </Bullet>
      </Reveal>
      <Reveal delay={32} from="left">
        <Bullet accent={colors.amber}>
          <b style={{ color: colors.amber }}>Unique</b> results are called out per country.
        </Bullet>
      </Reveal>
      <Reveal delay={40} from="left">
        <Bullet>
          Tabs switch to <b>ads</b>, <b>local pack</b>, <b>People Also Ask</b> and{" "}
          <b>related searches</b> to expose dialect and intent.
        </Bullet>
      </Reveal>
      <Reveal delay={48} from="left">
        <div
          style={{
            marginTop: 6,
            padding: "14px 18px",
            borderRadius: 12,
            background: colors.accentSoft,
            border: `1px solid ${colors.panelBorder}`,
            fontSize: 18,
            color: colors.text,
          }}
        >
          Every compare gets a stable, shareable URL.
        </div>
      </Reveal>
    </div>
  </Scene>
);
