/** Text normalisation shared by the store and the API routes. */

export function normalizeQuery(q: string): string {
  return q.trim().replace(/\s+/g, " ");
}
