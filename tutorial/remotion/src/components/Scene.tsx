import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { arabicText, colors, fonts } from "../theme";

export const Reveal: React.FC<{
  delay?: number;
  from?: "bottom" | "left" | "right";
  distance?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ delay = 0, from = "bottom", distance = 28, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200 },
    durationInFrames: 26,
  });
  const offset = interpolate(progress, [0, 1], [distance, 0]);
  const transform =
    from === "left"
      ? `translateX(${-offset}px)`
      : from === "right"
        ? `translateX(${offset}px)`
        : `translateY(${offset}px)`;

  return (
    <div style={{ opacity: progress, transform, ...style }}>{children}</div>
  );
};

const Dot: React.FC<{ active: boolean; done: boolean }> = ({
  active,
  done,
}) => (
  <span
    style={{
      width: active ? 30 : 10,
      height: 10,
      borderRadius: 999,
      background: active ? colors.accent : done ? colors.accentSoft : colors.faint,
      transition: "none",
    }}
  />
);

export const Scene: React.FC<{
  step: number;
  total: number;
  kicker: string;
  kickerAr?: string;
  title: string;
  titleAr?: string;
  rtl?: boolean;
  accent?: string;
  children: React.ReactNode;
}> = ({ step, total, kicker, kickerAr, title, titleAr, rtl = false, accent = colors.accent, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 24 });
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 12% 8%, #13284d 0%, #070d1a 46%, #050912 100%)",
        color: colors.text,
        fontFamily: rtl ? fonts.arabic : fonts.latin,
        direction: rtl ? "rtl" : "ltr",
        textAlign: rtl ? "right" : "left",
        padding: "58px 78px 46px",
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 34,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: accent,
                color: colors.bg,
                display: "grid",
                placeItems: "center",
                fontFamily: fonts.arabic,
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              د
            </div>
            <div style={{ fontSize: 20, letterSpacing: 4, color: colors.muted }}>
              DALEEL
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {Array.from({ length: total }).map((_, index) => (
              <Dot
                key={index}
                active={index === step - 1}
                done={index < step - 1}
              />
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 28 }}>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 18,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: accent,
                marginBottom: 10,
              }}
            >
              {kicker}
            </div>
            <div style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.08 }}>
              {title}
            </div>
          </div>
          {titleAr ? (
            <div
              style={{
                ...arabicText,
                fontSize: 38,
                color: colors.muted,
                maxWidth: 520,
                paddingBottom: 4,
              }}
            >
              {titleAr}
            </div>
          ) : null}
        </div>
        {kickerAr ? (
          <div
            style={{
              ...arabicText,
              fontSize: 22,
              color: colors.faint,
              marginTop: 10,
            }}
          >
            {kickerAr}
          </div>
        ) : null}

        <div
          style={{
            flex: 1,
            display: "flex",
            gap: 54,
            alignItems: "center",
            marginTop: 22,
          }}
        >
          {children}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1px solid ${colors.panelBorder}`,
            paddingTop: 16,
            color: colors.faint,
            fontSize: 17,
          }}
        >
          <span>Daleel · دليل</span>
          <span>
            {rtl
              ? "تطبيق SerpApi كامل · ليس عرضا تعليميا"
              : "Complete SerpApi application · not a tutorial demo"}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Bullet: React.FC<{
  children: React.ReactNode;
  accent?: string;
}> = ({ children, accent = colors.accent }) => (
  <div
    style={{
      display: "flex",
      gap: 14,
      alignItems: "flex-start",
      fontSize: 24,
      lineHeight: 1.45,
      color: colors.text,
    }}
  >
    <span
      style={{
        width: 9,
        height: 9,
        borderRadius: 999,
        background: accent,
        marginTop: 13,
        flexShrink: 0,
      }}
    />
    <span>{children}</span>
  </div>
);
