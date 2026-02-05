import { getPrefs } from "@/lib/prefs";
import { t } from "@/lib/i18n";
import CompareForm from "./components/CompareForm";

export default async function Home() {
  const { locale } = await getPrefs();
  return (
    <div className="hero">
      <h1>
        {t(locale, "appTitle")}{" "}
        <span className="h1-alt" lang={locale === "ar" ? "en" : "ar"}>
          {t(locale, "appTitleAlt")}
        </span>
      </h1>
      <p>{t(locale, "tagline")}</p>
      <CompareForm locale={locale} />
      <p className="muted small" style={{ marginTop: 24 }}>
        {t(locale, "cachedNote")}
      </p>
    </div>
  );
}
