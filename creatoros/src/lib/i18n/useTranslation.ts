"use client";

// React hook exposing the current locale and a t() function.
// The locale is derived from the current path (/es, /fr) with an effect
// so server-rendered markup can hydrate with the correct locale.

import { useEffect, useState } from "react";
import { getLocaleFromPath, type Locale } from "./locales";
import { t } from "./index";

export function useTranslation() {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const { locale } = getLocaleFromPath(window.location.pathname);
    setLocale(locale);
  }, []);

  return {
    locale,
    t: (key: string) => t(locale, key),
  };
}
