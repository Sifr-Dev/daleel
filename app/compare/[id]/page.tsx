import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { loadCompare } from "@/lib/service";
import { alignResults } from "@/lib/compare";
import { computeInsights } from "@/lib/insights";
import { MARKETS } from "@/lib/markets";
import { getPrefs } from "@/lib/prefs";
import { t, formatNumber, marketName } from "@/lib/i18n";


const MARKET_COLORS: Record<string, string> = {
  eg: "var(--eg)",
  sa: "var(--sa)",
  ae: "var(--ae)",
  ma: "var(--ma)",
};

export default async function ComparePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const runId = Number(id);
  if (!Number.isInteger(runId) || runId <= 0) notFound();

  const db = getDb();
  const stored = loadCompare(db, runId);
  if (!stored) notFound();

  const { locale, arabicDigits } = await getPrefs();
  const rows = alignResults(stored.perMarket);
  const insights = computeInsights(stored.perMarket);

  const fmt = (n: number) => formatNumber(n, arabicDigits);
  const runDate = new Date(stored.createdAt).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <div className="share-bar">
        <h1 style={{ fontSize: 22, margin: 0 }}>
          {t(locale, "resultsFor")} &laquo;{stored.query}&raquo;
        </h1>
        <span>
          {t(locale, "runAt")} {runDate} · {t(locale, "shareNote")}
        </span>
      </div>

      <section className="section card">
        <h2>{t(locale, "organicResults")}</h2>
        {rows.map((row) => {
          const onlyMarket = MARKETS.find((m) => row.positions[m.code] !== null);
          return (
            <div className="result-row" key={row.link}>
              <div className="rank-badges">
                {MARKETS.map((m) => {
                  const pos = row.positions[m.code];
                  return (
                    <span className={`rank-badge${pos === null ? " miss" : ""}`} key={m.code}>
                      <span className="dot" style={{ background: MARKET_COLORS[m.code] }} />
                      {marketName(m.code, locale)}
                      <span className="num">{pos === null ? "—" : fmt(pos)}</span>
                    </span>
                  );
                })}
              </div>
              <div className="result-body">
                <p className="result-title">
                  <a href={row.link} target="_blank" rel="noopener noreferrer">
                    {row.title || row.domain}
                  </a>
                  {row.marketCount === 1 && onlyMarket ? (
                    <span className="unique-tag">
                      {t(locale, "onlyIn")} {marketName(onlyMarket.code, locale)}
                    </span>
                  ) : null}
                </p>
                <span className="result-domain">{row.domain}</span>
                {row.snippet ? <p className="result-snippet">{row.snippet}</p> : null}
              </div>
            </div>
          );
        })}
      </section>

      <section className="section card">
        <h2>{t(locale, "sharedDomains")}</h2>
        <div className="domain-chips">
          {insights.sharedDomains.length ? (
            insights.sharedDomains.map((d) => (
              <span className="domain-chip" key={d}>
                {d}
              </span>
            ))
          ) : (
            <span className="muted small">—</span>
          )}
        </div>
        <div className="market-grid" style={{ marginTop: 18 }}>
          {MARKETS.map((m) => (
            <div className="market-col" key={m.code}>
              <h4>
                <span className="market-dot" style={{ background: MARKET_COLORS[m.code] }} />
                {t(locale, "uniqueTo")} {marketName(m.code, locale)}
              </h4>
              <div className="domain-chips">
                {insights.uniqueDomains[m.code].length ? (
                  insights.uniqueDomains[m.code].map((d) => (
                    <span className="domain-chip" key={d}>
                      {d}
                    </span>
                  ))
                ) : (
                  <span className="muted small">—</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section card">
        <h2>{t(locale, "peopleAlsoAsk")}</h2>
        <div className="market-grid">
          {MARKETS.map((m) => (
            <div className="market-col" key={m.code}>
              <h4>
                <span className="market-dot" style={{ background: MARKET_COLORS[m.code] }} />
                {marketName(m.code, locale)}
              </h4>
              <ul>
                {insights.peopleAlsoAsk[m.code].length ? (
                  insights.peopleAlsoAsk[m.code].map((q) => (
                    <li key={q.question}>
                      {q.question}
                      {q.unique ? (
                        <span className="unique-tag">
                          {t(locale, "onlyIn")} {marketName(m.code, locale)}
                        </span>
                      ) : null}
                    </li>
                  ))
                ) : (
                  <li className="muted">—</li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section card">
        <h2>{t(locale, "localPack")} · {t(locale, "ads")}</h2>
        <div className="market-grid">
          {MARKETS.map((m) => (
            <div className="market-col" key={m.code}>
              <h4>
                <span className="market-dot" style={{ background: MARKET_COLORS[m.code] }} />
                {marketName(m.code, locale)}
              </h4>
              {insights.localPack[m.code].length ? (
                <ul>
                  {insights.localPack[m.code].map((p) => (
                    <li key={p.title}>
                      {p.title}
                      {p.type ? <span className="muted"> · {p.type}</span> : null}
                      {typeof p.rating === "number" ? (
                        <span className="muted"> · ★ {formatNumber(p.rating, arabicDigits)}</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted small">—</p>
              )}
              <h3 className="small muted">{t(locale, "ads")}</h3>
              {insights.ads[m.code].length ? (
                <ul>
                  {insights.ads[m.code].map((a) => (
                    <li key={a.title + a.domain}>
                      {a.title} <span className="result-domain">{a.domain}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted small">{t(locale, "noAds")}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="section card">
        <h2>{t(locale, "relatedSearches")}</h2>
        <div className="market-grid">
          {MARKETS.map((m) => (
            <div className="market-col" key={m.code}>
              <h4>
                <span className="market-dot" style={{ background: MARKET_COLORS[m.code] }} />
                {marketName(m.code, locale)}
              </h4>
              <div className="domain-chips">
                {insights.relatedSearches[m.code].length ? (
                  insights.relatedSearches[m.code].map((q) => (
                    <span className="domain-chip" style={{ direction: "rtl" }} key={q}>
                      {q}
                    </span>
                  ))
                ) : (
                  <span className="muted small">—</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
