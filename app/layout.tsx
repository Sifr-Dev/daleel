import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { getPrefs } from "@/lib/prefs";
import { t } from "@/lib/i18n";
import Toggles from "./components/Toggles";
import BudgetBadge from "./components/BudgetBadge";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getPrefs();
  return {
    title: `${t(locale, "appTitle")} | ${t(locale, "appTitleAlt")}`,
    description: t(locale, "tagline"),
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale } = await getPrefs();
  const dir = locale === "ar" ? "rtl" : "ltr";
  return (
    <html lang={locale} dir={dir}>
      <body>
        <header className="site-header">
          <div className="shell">
            <Link href="/" className="brand">
              <span lang={locale}>{t(locale, "appTitle")}</span>
              <span className="brand-alt" lang={locale === "ar" ? "en" : "ar"}>
                {t(locale, "appTitleAlt")}
              </span>
            </Link>
            <nav className="nav">
              <Link href="/">{t(locale, "homeLink")}</Link>
              <Link href="/track">{t(locale, "trackerLink")}</Link>
            </nav>
          </div>
        </header>
        <main className="shell">{children}</main>
        <footer className="site-footer">
          <div className="shell">
            <span>{t(locale, "footerBuilt")}</span>
            <BudgetBadge locale={locale} />
            <Toggles locale={locale} />
          </div>
        </footer>
      </body>
    </html>
  );
}
