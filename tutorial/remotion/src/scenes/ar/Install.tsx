import React from "react";
import { Bullet, Reveal, Scene } from "../../components/Scene";
import { CodeCard } from "../../components/CodeCard";
import { colors } from "../../theme";

const LAYOUT = [
  ["app/", "لوحة التحكم والمسارات"],
  ["lib/", "عميل SerpApi والمخزن"],
  ["tests/", "اختبارات على ردود محفوظة"],
  ["serpkit/", "مجموعة العقود"],
  ["tutorial/", "مشروع الفيديو هذا"],
];

export const Install: React.FC = () => (
  <Scene
    step={1}
    total={8}
    rtl
    kicker="الخطوة الأولى: التثبيت"
    title="استنسخ المشروع وثبّت الحزم"
  >
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
      <Reveal delay={10}>
        <CodeCard
          title="terminal"
          lines={[
            { text: "git clone https://github.com/Sifr-Dev/daleel.git", tone: "prompt" },
            { text: "cd daleel", tone: "prompt" },
            { text: "npm install", tone: "prompt" },
            { text: "Node 20+ مطلوب", tone: "comment" },
          ]}
        />
      </Reveal>
      <Reveal delay={32}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Bullet>Next.js 16 وTypeScript وMongoDB وzod.</Bullet>
          <Bullet>التثبيت يعمل من ملف القفل المرفق دون اتصال بالشبكة.</Bullet>
          <Bullet accent={colors.amber}>لا تحتاج مفتاح API لتجربة الواجهة بالبيانات المحفوظة.</Bullet>
        </div>
      </Reveal>
    </div>

    <Reveal delay={22} style={{ width: 400, flexShrink: 0 }}>
      <div
        style={{
          border: `1px solid ${colors.panelBorder}`,
          borderRadius: 18,
          padding: 26,
          background: "rgba(16, 28, 52, 0.6)",
        }}
      >
        <div style={{ fontSize: 17, letterSpacing: 2, color: colors.accent }}>ماذا ستحصل عليه</div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 14 }}>
          {LAYOUT.map(([path, label]) => (
            <div key={path} style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
              <span dir="ltr" style={{ fontFamily: "monospace", fontSize: 18, color: colors.text }}>
                {path}
              </span>
              <span style={{ fontSize: 16, color: colors.muted }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  </Scene>
);
