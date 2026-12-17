"use client";

// Keeps <html lang> in sync with the current locale path (/es, /fr).
import { useEffect } from "react";
import { getLocaleFromPath } from "@/lib/i18n/locales";

export function LocaleHtmlSync() {
  useEffect(() => {
    const { locale } = getLocaleFromPath(window.location.pathname);
    document.documentElement.lang = locale;
  }, []);
  return null;
}
