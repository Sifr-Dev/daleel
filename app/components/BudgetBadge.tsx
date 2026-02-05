"use client";

import { useEffect, useState } from "react";
import { t, formatNumber, type Locale } from "@/lib/i18n";

interface Budget {
  left: number;
  monthly: number | null;
  used: number | null;
}

export default function BudgetBadge({ locale }: { locale: Locale }) {
  const [budget, setBudget] = useState<Budget | null>(null);

  useEffect(() => {
    fetch("/api/budget")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setBudget(d))
      .catch(() => setBudget(null));
  }, []);

  if (!budget) {
    return <span>{t(locale, "budgetUnknown")}</span>;
  }
  const arabicDigits =
    typeof document !== "undefined" &&
    document.cookie.split("; ").some((c) => c === "digits=arabic");
  return (
    <span>
      {t(locale, "budget")}: {formatNumber(budget.left, arabicDigits)} {t(locale, "searches")}
    </span>
  );
}
