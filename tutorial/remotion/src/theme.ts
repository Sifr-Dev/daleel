import type { CSSProperties } from "react";

export const colors = {
  bg: "#070d1a",
  bgSoft: "#0d1830",
  panel: "rgba(16, 28, 52, 0.82)",
  panelBorder: "rgba(120, 170, 255, 0.18)",
  text: "#eef4ff",
  muted: "#93a4c4",
  faint: "#5c6f93",
  accent: "#4fd1c5",
  accentSoft: "rgba(79, 209, 197, 0.14)",
  amber: "#f6c177",
  amberSoft: "rgba(246, 193, 119, 0.14)",
  rose: "#f28ba8",
  green: "#8ee6a8",
} as const;

export const fonts = {
  latin:
    '"Inter", "SF Pro Display", "Segoe UI", system-ui, -apple-system, sans-serif',
  arabic:
    '"Noto Naskh Arabic", "Geeza Pro", "Segoe UI", "Arial", system-ui, sans-serif',
  mono: '"JetBrains Mono", "SFMono-Regular", "Cascadia Code", Consolas, monospace',
} as const;

export const arabicText: CSSProperties = {
  fontFamily: fonts.arabic,
  direction: "rtl",
  textAlign: "right",
  lineHeight: 1.7,
};

export const card: CSSProperties = {
  background: colors.panel,
  border: `1px solid ${colors.panelBorder}`,
  borderRadius: 20,
  boxShadow: "0 30px 80px rgba(0, 0, 0, 0.35)",
};

export const monoSmall: CSSProperties = {
  fontFamily: fonts.mono,
  fontSize: 22,
  letterSpacing: 0.2,
};
