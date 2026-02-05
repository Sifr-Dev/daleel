import { formatNumber } from "@/lib/i18n";

export interface HistoryPoint {
  checkedAt: string;
  position: number | null;
}

interface Props {
  points: HistoryPoint[];
  color: string;
  arabicDigits: boolean;
}

const W = 220;
const H = 64;
const PAD = 6;

export default function HistoryChart({ points, color, arabicDigits }: Props) {
  const known = points.filter((p) => p.position !== null) as { checkedAt: string; position: number }[];
  if (known.length === 0) {
    return <span className="muted small">—</span>;
  }
  const maxPos = Math.max(10, ...known.map((p) => p.position));
  const n = points.length;
  const coords = points
    .map((p, i) => {
      if (p.position === null) return null;
      const x = n === 1 ? W / 2 : PAD + (i / (n - 1)) * (W - 2 * PAD);
      const y = PAD + ((p.position - 1) / (maxPos - 1)) * (H - 2 * PAD);
      return { x, y, position: p.position, checkedAt: p.checkedAt };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null);

  const path = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const last = coords[coords.length - 1];

  return (
    <svg width={W} height={H} role="img" style={{ display: "block" }}>
      <line x1={PAD} y1={PAD} x2={W - PAD} y2={PAD} stroke="var(--border)" strokeDasharray="3 3" />
      {coords.length > 1 ? <path d={path} fill="none" stroke={color} strokeWidth={2} /> : null}
      {coords.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={3} fill={color}>
          <title>{`${c.checkedAt.slice(0, 10)}: ${c.position}`}</title>
        </circle>
      ))}
      <text x={last.x} y={Math.max(10, last.y - 7)} fontSize={11} fill={color} textAnchor="middle" fontWeight={700}>
        {formatNumber(last.position, arabicDigits)}
      </text>
    </svg>
  );
}
