"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { t, type Locale } from "@/lib/i18n";

export function AddKeywordForm({ locale }: { locale: Locale }) {
  const [keyword, setKeyword] = useState("");
  const [domain, setDomain] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  return (
    <form
      className="add-form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!keyword.trim() || !domain.trim()) return;
        setBusy(true);
        await fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ keyword: keyword.trim(), domain: domain.trim() }),
        });
        setKeyword("");
        setDomain("");
        setBusy(false);
        router.refresh();
      }}
    >
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder={t(locale, "keyword")}
        dir="auto"
      />
      <input
        type="text"
        className="domain-input"
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
        placeholder="example.com"
      />
      <button className="primary" type="submit" disabled={busy}>
        {t(locale, "add")}
      </button>
    </form>
  );
}

export function KeywordActions({ id, locale }: { id: string; locale: Locale }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  return (
    <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
      <button
        className="secondary"
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError(null);
          const res = await fetch("/api/track/check", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
          });
          if (res.status === 503) setError(t(locale, "errorNoKey"));
          setBusy(false);
          router.refresh();
        }}
      >
        {busy ? t(locale, "checking") : t(locale, "check")}
      </button>
      <button
        className="secondary danger"
        type="button"
        onClick={async () => {
          await fetch(`/api/track?id=${id}`, { method: "DELETE" });
          router.refresh();
        }}
      >
        {t(locale, "delete")}
      </button>
      {error ? <span className="small" style={{ color: "var(--danger)" }}>{error}</span> : null}
    </span>
  );
}
