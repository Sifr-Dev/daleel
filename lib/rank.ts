import { domainOf } from "./compare";

export function normalizeDomain(input: string): string {
  let d = input.trim().toLowerCase();
  d = d.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  return d.replace(/^www\./, "");
}

export function findPosition(
  results: { link: string; position: number }[],
  targetDomain: string
): number | null {
  const target = normalizeDomain(targetDomain);
  if (!target) return null;
  for (const r of results) {
    const host = domainOf(r.link).toLowerCase();
    if (host === target || host.endsWith("." + target)) return r.position;
  }
  return null;
}
