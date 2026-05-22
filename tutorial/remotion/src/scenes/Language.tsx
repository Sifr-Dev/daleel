import React from "react";
import { Bullet, Reveal, Scene } from "../components/Scene";
import { toNumerals } from "../components/ComparePreview";
import { arabicText, card, colors, fonts } from "../theme";

const Row: React.FC<{ label: string; value: string; rtl?: boolean }> = ({
  label,
  value,
  rtl,
}) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 0",
      borderBottom: `1px solid ${colors.panelBorder}`,
      direction: rtl ? "rtl" : "ltr",
    }}
  >
    <span style={{ color: colors.muted, fontSize: 17, fontFamily: rtl ? fonts.arabic : fonts.latin }}>
      {label}
    </span>
    <span style={{ color: colors.text, fontSize: 20, fontFamily: fonts.mono }}>{value}</span>
  </div>
);

const Panel: React.FC<{
  lang: "ar" | "en";
  arabicNumerals: boolean;
}> = ({ lang, arabicNumerals }) => {
  const rtl = lang === "ar";
  const title = rtl ? "عرض المقارنة" : "Compare view";
  return (
    <div
      style={{
        ...card,
        padding: 22,
        flex: 1,
        direction: rtl ? "rtl" : "ltr",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: rtl ? fonts.arabic : fonts.latin,
            fontSize: 21,
            color: colors.text,
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontFamily: fonts.mono,
            fontSize: 13,
            color: colors.accent,
            padding: "3px 8px",
            borderRadius: 6,
            background: colors.accentSoft,
          }}
        >
          {rtl ? "RTL" : "LTR"}
        </span>
      </div>
      <Row label={rtl ? "الأسواق" : "Markets"} value={toNumerals(4, arabicNumerals)} rtl={rtl} />
      <Row label={rtl ? "النتائج" : "Results"} value={toNumerals(20, arabicNumerals)} rtl={rtl} />
      <Row
        label={rtl ? "الترتيب" : "Position"}
        value={toNumerals(3, arabicNumerals)}
        rtl={rtl}
      />
      <div
        style={{
          marginTop: 14,
          fontSize: 15,
          color: colors.faint,
          fontFamily: rtl ? fonts.arabic : fonts.latin,
          textAlign: rtl ? "right" : "left",
        }}
      >
        {rtl ? "مصر · السعودية · الإمارات · المغرب" : "Egypt · Saudi Arabia · UAE · Morocco"}
      </div>
    </div>
  );
};

export const Language: React.FC = () => (
  <Scene
    step={6}
    total={8}
    kicker="Step 06 · Arabic / English"
    kickerAr="الخطوة السادسة: اللغة والأرقام"
    title="Switch language and numerals"
    titleAr="بدّل اللغة والأرقام"
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
      <Reveal delay={8}>
        <Bullet>Arabic is the default: full RTL layout, Arabic copy in the UI and charts.</Bullet>
      </Reveal>
      <Reveal delay={16}>
        <Bullet>The header toggles English without reloading the current compare.</Bullet>
      </Reveal>
      <Reveal delay={24}>
        <Bullet accent={colors.amber}>
          A second toggle swaps Western digits for Eastern Arabic numerals (١٢٣ ↔ 123).
        </Bullet>
      </Reveal>
      <Reveal delay={32}>
        <Bullet accent={colors.green}>
          Preferences persist locally, so the next visit keeps your choice.
        </Bullet>
      </Reveal>

      <Reveal delay={40}>
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 4,
            padding: 12,
            borderRadius: 12,
            background: "rgba(5, 10, 22, 0.55)",
            border: `1px solid ${colors.panelBorder}`,
            width: "fit-content",
          }}
        >
          <span
            style={{
              ...arabicText,
              fontSize: 18,
              color: colors.text,
              padding: "4px 12px",
              borderRadius: 8,
              background: colors.accentSoft,
            }}
          >
            العربية
          </span>
          <span style={{ fontSize: 18, color: colors.faint, padding: "4px 6px" }}>English</span>
          <span style={{ width: 1, background: colors.panelBorder }} />
          <span style={{ fontSize: 18, color: colors.faint, padding: "4px 6px" }}>123</span>
          <span
            style={{
              fontFamily: fonts.arabic,
              fontSize: 18,
              color: colors.text,
              padding: "4px 12px",
              borderRadius: 8,
              background: colors.amberSoft,
            }}
          >
            ١٢٣
          </span>
        </div>
      </Reveal>
    </div>

    <Reveal delay={18} from="right" style={{ width: 760, flexShrink: 0 }}>
      <div style={{ display: "flex", gap: 16 }}>
        <Panel lang="ar" arabicNumerals />
        <Panel lang="en" arabicNumerals={false} />
      </div>
    </Reveal>
  </Scene>
);
