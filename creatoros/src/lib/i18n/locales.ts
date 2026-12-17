// Phase 1 i18n core: locale list, path parsing, cookie persistence.
// English is the default locale and lives at the root path (".").

export const LOCALES = ["en", "es", "fr"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

const LOCALE_COOKIE = "creatoros_locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/**
 * Parse a pathname into { locale, pathname }.
 * "/"            -> en, "/"
 * "/es/foo"      -> es, "/foo"
 * "/fr/foo"      -> fr, "/foo"
 */
export function getLocaleFromPath(pathname: string): { locale: Locale; pathname: string } {
  if (pathname.startsWith("/es/")) return { locale: "es", pathname: pathname.slice("/es".length) || "/" };
  if (pathname.startsWith("/fr/")) return { locale: "fr", pathname: pathname.slice("/fr".length) || "/" };
  return { locale: DEFAULT_LOCALE, pathname: pathname };
}

/** Read the locale cookie (client-side). */
export function getLocaleFromCookie(): Locale {
  if (typeof document === "undefined") return DEFAULT_LOCALE;
  const match = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${LOCALE_COOKIE}=`));
  if (!match) return DEFAULT_LOCALE;
  const value = match.slice(LOCALE_COOKIE.length + 1);
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/** Persist the locale choice (client-side). */
export function setLocaleCookie(locale: Locale): void {
  if (typeof document === "undefined") return;
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}
