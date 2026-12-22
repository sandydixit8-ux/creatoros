"use client";

// React hook exposing the current locale and a t() function.
// The locale is derived from the current route (/es, /fr) on both server and
// client, so server-rendered markup hydrates with the correct locale directly.

import { usePathname } from "next/navigation";
import { getLocaleFromPath } from "./locales";
import { t } from "./index";

export function useTranslation() {
  const pathname = usePathname();
  const { locale } = getLocaleFromPath(pathname ?? "/");

  return {
    locale,
    t: (key: string) => t(locale, key),
  };
}
