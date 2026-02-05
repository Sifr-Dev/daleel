import { cookies } from "next/headers";
import type { Locale } from "./i18n";

export interface Prefs {
  locale: Locale;
  arabicDigits: boolean;
}

export async function getPrefs(): Promise<Prefs> {
  const c = await cookies();
  const locale: Locale = c.get("locale")?.value === "en" ? "en" : "ar";
  const arabicDigits = c.get("digits")?.value === "arabic";
  return { locale, arabicDigits };
}
