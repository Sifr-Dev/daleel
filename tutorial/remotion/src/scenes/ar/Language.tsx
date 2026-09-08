import React from "react";
import { Bullet, Reveal, Scene } from "../../components/Scene";
import { card, colors, fonts } from "../../theme";

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 0",
      borderBottom: `1px solid ${colors.panelBorder}`,
    }}
  >
    <span style={{ color: colors.muted, fontSize: 17, fontFamily: fonts.arabic }}>{label}</span>
    <span dir="ltr" style={{ color: colors.text, fontSize: 20, fontFamily: fonts.mono }}>
      {value}
    </span>
  </div>
);

export const Language: React.FC = () => (
  <Scene
    step={6}
    total={8}
    rtl
    kicker="الخطوة السادسة: اللغة والأرقام"
    title="بدّل اللغة والأرقام"
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
      <Reveal delay={8}>
        <Bullet>العربية هي الافتراضية: تخطيط كامل من اليمين إلى اليسار وواجهة عربية.</Bullet>
      </Reveal>
      <Reveal delay={16}>
        <Bullet>التبديل إلى الإنجليزية يتم دون إعادة تحميل المقارنة الحالية.</Bullet>
      </Reveal>
      <Reveal delay={24}>
        <Bullet accent={colors.amber}>تبديل ثانٍ يستبدل الأرقام الغربية بالأرقام العربية المشرقية.</Bullet>
      </Reveal>
      <Reveal delay={32}>
        <Bullet accent={colors.green}>يُحفظ الاختيار محليا لتبقى تفضيلاتك في الزيارة التالية.</Bullet>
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
              fontSize: 18,
              color: colors.text,
              padding: "4px 12px",
              borderRadius: 8,
              background: colors.accentSoft,
            }}
          >
            العربية
          </span>
          <span dir="ltr" style={{ fontSize: 18, color: colors.faint, padding: "4px 6px" }}>
            English
          </span>
          <span style={{ width: 1, background: colors.panelBorder }} />
          <span dir="ltr" style={{ fontSize: 18, color: colors.faint, padding: "4px 6px" }}>
            123
          </span>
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

    <Reveal delay={18} style={{ width: 500, flexShrink: 0 }}>
      <div style={{ ...card, padding: 22, direction: "rtl" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: "center" }}>
          <span style={{ fontFamily: fonts.arabic, fontSize: 21, color: colors.text }}>عرض المقارنة</span>
          <span
            dir="ltr"
            style={{
              fontFamily: fonts.mono,
              fontSize: 13,
              color: colors.accent,
              padding: "3px 8px",
              borderRadius: 6,
              background: colors.accentSoft,
            }}
          >
            RTL
          </span>
        </div>
        <Row label="الأسواق" value="٤" />
        <Row label="النتائج" value="٢٠" />
        <Row label="الترتيب" value="٣" />
        <div style={{ marginTop: 14, fontSize: 15, color: colors.faint, textAlign: "right" }}>
          مصر · السعودية · الإمارات · المغرب
        </div>
      </div>
    </Reveal>
  </Scene>
);
