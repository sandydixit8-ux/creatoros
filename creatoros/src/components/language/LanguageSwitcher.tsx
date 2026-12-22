"use client";

// Language switcher for the public site header and footer.
// Lists English, Español and Français; switching sets the locale cookie
// and navigates to the same path under the new locale prefix
// (en has no prefix; /es and /fr do).

import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/i18n/locales";
import { getLocaleFromPath } from "@/lib/i18n/locales";

const LABELS: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
};

function withLocale(locale: Locale, pathname: string): string {
  if (locale === "en") {
    return pathname.replace(/^\/(es|fr)/, "");
  }
  return `/${locale}${pathname}`;
}

export function LanguageSwitcher() {
  // Derived from the route on both server and client, so hydration agrees
  // without an effect that re-renders after mount.
  const pathname = usePathname();
  const { locale: current } = getLocaleFromPath(pathname ?? "/");

  const switchTo = (locale: Locale) => {
    if (locale === current) return;
    // Remember the choice.
    document.cookie = `creatoros_locale=${locale}; path=/; max-age=31536000; samesite=lax`;
    window.location.href = withLocale(locale, window.location.pathname);
  };

  return (
    <select
      aria-label="Language"
      value={current}
      onChange={(e) => switchTo(e.target.value as Locale)}
    >
      {LOCALES.map((l) => (
        <option key={l} value={l}>
          {LABELS[l]}
        </option>
      ))}
    </select>
  );
}
