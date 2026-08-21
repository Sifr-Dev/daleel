"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { t, type Locale } from "@/lib/i18n";
import { SEED_QUERIES } from "@/lib/seed-queries";

export default function CompareForm({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function submit(q: string) {
    const trimmed = q.trim();
    if (!trimmed) {
      setError(t(locale, "emptyQuery"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed }),
      });
      const data = (await res.json()) as { id?: string; error?: string };
      if (res.status === 503 && data.error === "missing_key") {
        setError(t(locale, "errorNoKey"));
      } else if (!res.ok || !data.id) {
        setError(t(locale, "errorGeneric"));
      } else {
        router.push(`/compare/${data.id}`);
      }
    } catch {
      setError(t(locale, "errorGeneric"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="compare-form">
      <form
        className="compare-row"
        onSubmit={(e) => {
          e.preventDefault();
          submit(query);
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(locale, "inputPlaceholder")}
          dir="auto"
          aria-label={t(locale, "keyword")}
        />
        <button className="primary" type="submit" disabled={busy}>
          {busy ? t(locale, "comparing") : t(locale, "compareButton")}
        </button>
      </form>
      {error ? <div className="error-box">{error}</div> : null}
      <div className="chips">
        <span className="chips-label">{t(locale, "suggestions")}</span>
        {SEED_QUERIES.map((q) => (
          <button key={q} type="button" className="chip" disabled={busy} onClick={() => submit(q)}>
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
