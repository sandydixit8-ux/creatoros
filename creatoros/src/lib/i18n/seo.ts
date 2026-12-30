// Per-locale SEO metadata helper.
// Every localized page uses this so canonical and hreflang are consistent:
//   en -> /path        (default, preserved for existing SEO value)
//   es -> /es/path
//   fr -> /fr/path
//   x-default -> /path
// Only paths with a real /es or /fr route should be passed here.

import type { Metadata } from "next";
import type { Locale } from "./locales";
import { seoDescription, seoTitle } from "./seo-trim";

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
};

/** Build the path for a locale (English has no prefix). */
export function localizedPath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return `/${locale}${path === "/" ? "" : path}`;
}

export type LocalizedSeoInput = {
  title: string;
  description: string;
  /** Page-level OG title; defaults to title. */
  ogTitle?: string;
  /** Page-level OG description; defaults to description. */
  ogDescription?: string;
};

/** Metadata for one locale of a page that exists in en, es and fr. */
export function localizedMetadata(
  locale: Locale,
  path: string,
  input: LocalizedSeoInput
): Metadata {
  const canonical = localizedPath(locale, path);
  const ogTitle = input.ogTitle ?? input.title;
  const ogDescription = input.ogDescription ?? input.description;
  return {
    title: seoTitle(input.title),
    description: seoDescription(input.description),
    alternates: {
      canonical,
      languages: {
        en: path,
        es: localizedPath("es", path),
        fr: localizedPath("fr", path),
        "x-default": path,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "CreatorOS",
      locale: OG_LOCALE[locale],
      title: ogTitle,
      description: ogDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
    },
  };
}
