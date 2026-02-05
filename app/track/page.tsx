import { getDb } from "@/lib/db";
import { MARKETS, type MarketCode } from "@/lib/markets";
import { getPrefs } from "@/lib/prefs";
import { t, formatNumber, marketName } from "@/lib/i18n";
import HistoryChart, { type HistoryPoint } from "../components/HistoryChart";
import { AddKeywordForm, KeywordActions } from "../components/TrackClient";


const MARKET_COLORS: Record<string, string> = {
  eg: "#0f766e",
  sa: "#15803d",
  ae: "#b45309",
  ma: "#1d4ed8",
};

interface KeywordRow {
  id: number;
  keyword: string;
  domain: string;
}
interface CheckRow {
  keyword_id: number;
  market: MarketCode;
  position: number | null;
  checked_at: string;
}

export default async function TrackPage() {
  const db = getDb();
  const keywords = db
    .prepare("SELECT id, keyword, domain FROM tracked_keywords ORDER BY id DESC")
    .all() as KeywordRow[];
  const checks = db
    .prepare("SELECT keyword_id, market, position, checked_at FROM rank_checks ORDER BY checked_at ASC, id ASC")
    .all() as CheckRow[];

  const { locale, arabicDigits } = await getPrefs();
  const fmt = (n: number) => formatNumber(n, arabicDigits);

  return (
    <div className="section">
      <h1 style={{ fontSize: 24 }}>{t(locale, "trackerLink")}</h1>
      <div className="card">
        <h2 className="small muted" style={{ marginTop: 0 }}>
          {t(locale, "addKeyword")}
        </h2>
        <AddKeywordForm locale={locale} />
        {keywords.length === 0 ? (
          <p className="muted">{t(locale, "noKeywords")}</p>
        ) : (
          <table className="track-table">
            <thead>
              <tr>
                <th>{t(locale, "keyword")}</th>
                <th>{t(locale, "latestPositions")}</th>
                <th>{t(locale, "history")}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {keywords.map((kw) => {
                const kwChecks = checks.filter((c) => c.keyword_id === kw.id);
                return (
                  <tr key={kw.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{kw.keyword}</div>
                      <div className="result-domain">{kw.domain}</div>
                    </td>
                    <td>
                      {MARKETS.map((m) => {
                        const marketChecks = kwChecks.filter((c) => c.market === m.code);
                        const latest = marketChecks[marketChecks.length - 1];
                        return (
                          <div key={m.code} className="small" style={{ display: "flex", gap: 6, alignItems: "center" }}>
                            <span className="market-dot" style={{ background: MARKET_COLORS[m.code] }} />
                            {marketName(m.code, locale)}:{" "}
                            {!latest ? (
                              <span className="pos-cell miss">{t(locale, "notChecked")}</span>
                            ) : latest.position === null ? (
                              <span className="pos-cell miss">{t(locale, "notFound")}</span>
                            ) : (
                              <span className="pos-cell">{fmt(latest.position)}</span>
                            )}
                          </div>
                        );
                      })}
                    </td>
                    <td>
                      <div className="chart-wrap">
                        {MARKETS.map((m) => {
                          const points: HistoryPoint[] = kwChecks
                            .filter((c) => c.market === m.code)
                            .map((c) => ({ checkedAt: c.checked_at, position: c.position }));
                          return (
                            <div className="chart-box" key={m.code}>
                              <div className="label">
                                <span className="market-dot" style={{ background: MARKET_COLORS[m.code] }} />
                                {marketName(m.code, locale)}
                              </div>
                              <HistoryChart points={points} color={MARKET_COLORS[m.code]} arabicDigits={arabicDigits} />
                            </div>
                          );
                        })}
                      </div>
                    </td>
                    <td>
                      <KeywordActions id={kw.id} locale={locale} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
