"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";

function setCookie(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
}

export default function Toggles({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [digits, setDigits] = useState<"arabic" | "western">("western");

  useEffect(() => {
    const value = document.cookie
      .split("; ")
      .find((c) => c.startsWith("digits="))
      ?.split("=")[1];
    setDigits(value === "arabic" ? "arabic" : "western");
  }, []);

  return (
    <span className="toggles">
      <button
        className="secondary"
        type="button"
        onClick={() => {
          setCookie("locale", locale === "ar" ? "en" : "ar");
          router.refresh();
        }}
      >
        {locale === "ar" ? "English" : "العربية"}
      </button>
      <button
        className="secondary"
        type="button"
        onClick={() => {
          setCookie("digits", digits === "arabic" ? "western" : "arabic");
          router.refresh();
        }}
      >
        {digits === "arabic" ? "123" : "١٢٣"}
      </button>
    </span>
  );
}
