import React from "react";
import { Bullet, Reveal, Scene } from "../../components/Scene";
import { ComparePreview } from "../../components/ComparePreview";
import { colors } from "../../theme";

export const ReadResults: React.FC = () => (
  <Scene
    step={4}
    total={8}
    rtl
    kicker="الخطوة الرابعة: اقرأ النتائج"
    title="مصفوفة، مشتركة، وحصرية"
  >
    <Reveal delay={12} style={{ flexShrink: 0 }}>
      <ComparePreview scale={0.92} />
    </Reveal>

    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
      <Reveal delay={8}>
        <div style={{ fontSize: 23, color: colors.muted, lineHeight: 1.6 }}>
          يصفّعرض المقارنة النتيجة نفسها عبر الأسواق الأربعة ويبيّن ما تراه كل دولة دون غيرها.
        </div>
      </Reveal>
      <Reveal delay={24}>
        <Bullet accent={colors.accent}>النتائج <b style={{ color: colors.accent }}>المشتركة</b> تظهر في كل سوق في الصف نفسه.</Bullet>
      </Reveal>
      <Reveal delay={32}>
        <Bullet accent={colors.amber}>النتائج <b style={{ color: colors.amber }}>الحصرية</b> تُبرز لكل دولة على حدة.</Bullet>
      </Reveal>
      <Reveal delay={40}>
        <Bullet>
          التبويبات تعرض الإعلانات والنتائج المحلية وأسئلة يسألها الناس والبحث ذا الصلة.
        </Bullet>
      </Reveal>
      <Reveal delay={48}>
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
          لكل مقارنة رابط ثابت قابل للمشاركة.
        </div>
      </Reveal>
    </div>
  </Scene>
);
