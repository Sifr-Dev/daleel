import React from "react";
import { Bullet, Reveal, Scene } from "../../components/Scene";
import { CodeCard } from "../../components/CodeCard";
import { colors } from "../../theme";

const CHECKLIST = [
  ["الاستضافة", "Vercel مع MongoDB مشترك"],
  ["البناء", "npm ci && npm run build"],
  ["المتغيرات", "SERPAPI_KEY وMONGODB_URI كأسرار"],
  ["المخزن", "مستخدم Atlas بصلاحية readWrite على daleel"],
  ["النطاق", "سجل CNAME في is-a.dev"],
];

export const Deploy: React.FC = () => (
  <Scene
    step={8}
    total={8}
    rtl
    kicker="الخطوة الثامنة: النشر"
    title="انشر التطبيق"
    accent={colors.amber}
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
      <Reveal delay={8}>
        <CodeCard
          title="deploy"
          lines={[
            { text: "npm ci", tone: "prompt" },
            { text: "npm run build", tone: "prompt" },
            { text: "vercel --prod --yes --name daleel", tone: "prompt" },
            { text: "# الأسرار في Vercel، لا في git", tone: "comment" },
          ]}
        />
      </Reveal>
      <Reveal delay={34}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Bullet accent={colors.green}>
            النشر تم على Vercel؛ النتائج تبقى عبر الطلبات لأن المخزن MongoDB وليس ملفا محليا.
          </Bullet>
          <Bullet accent={colors.amber}>
            على استضافة serverless لا يصلح ملف SQLite؛ استخدم قاعدة بيانات مشتركة.
          </Bullet>
          <Bullet accent={colors.rose}>
            لا ترفع المفتاح أبدا؛ ضعه في إعدادات الأسرار في Vercel أو Atlas.
          </Bullet>
        </div>
      </Reveal>
    </div>

    <Reveal delay={20} style={{ width: 560, flexShrink: 0 }}>
      <div
        style={{
          border: `1px solid ${colors.panelBorder}`,
          borderRadius: 18,
          padding: 26,
          background: "rgba(16, 28, 52, 0.6)",
        }}
      >
        <div style={{ fontSize: 17, letterSpacing: 2, color: colors.amber }}>قائمة ما قبل النشر</div>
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
                <div dir="ltr" style={{ fontSize: 15, color: colors.muted, textAlign: "right" }}>
                  {value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  </Scene>
);
