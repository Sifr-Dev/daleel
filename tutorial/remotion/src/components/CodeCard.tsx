import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { card, colors, fonts } from "../theme";

export type CodeLine = {
  text: string;
  tone?: "prompt" | "command" | "comment" | "output" | "muted";
};

const toneColor: Record<NonNullable<CodeLine["tone"]>, string> = {
  prompt: colors.faint,
  command: colors.text,
  comment: colors.faint,
  output: colors.green,
  muted: colors.muted,
};

export const CodeCard: React.FC<{
  title?: string;
  lines: CodeLine[];
  start?: number;
  perLine?: number;
  width?: number | string;
}> = ({ title = "terminal", lines, start = 8, perLine = 6, width = "100%" }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        ...card,
        width,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "16px 22px",
          borderBottom: `1px solid ${colors.panelBorder}`,
          background: "rgba(5, 10, 22, 0.55)",
        }}
      >
        <span style={{ width: 11, height: 11, borderRadius: 999, background: "#ff6b6b" }} />
        <span style={{ width: 11, height: 11, borderRadius: 999, background: colors.amber }} />
        <span style={{ width: 11, height: 11, borderRadius: 999, background: colors.green }} />
        <span
          style={{
            marginLeft: 12,
            fontFamily: fonts.mono,
            fontSize: 17,
            color: colors.faint,
          }}
        >
          {title}
        </span>
      </div>
      <div
        style={{
          padding: "24px 28px",
          fontFamily: fonts.mono,
          fontSize: 22,
          lineHeight: 1.75,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          direction: "ltr",
          textAlign: "left",
          minHeight: 120,
        }}
      >
        {lines.map((line, index) => {
          const reveal = interpolate(
            frame,
            [start + index * perLine, start + index * perLine + 8],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          return (
            <div
              key={`${index}-${line.text}`}
              style={{
                opacity: reveal,
                color: toneColor[line.tone ?? "command"],
                transform: `translateX(${interpolate(reveal, [0, 1], [-6, 0])}px)`,
              }}
            >
              {line.tone === "comment" ? "" : line.tone === "prompt" ? "$ " : ""}
              {line.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};
