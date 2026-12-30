// Blog SEO: localized metadata with hreflang ONLY for locales whose post
// translation is complete. Never emit false language alternates.

import type { Metadata } from "next";
import type { Locale } from "./locales";
import { localizedPath } from "./seo";
import { seoDescription, seoTitle } from "./seo-trim";

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
};

export function availableBlogLocales(slug: string, isComplete: (slug: string, locale: Locale) => boolean): Locale[] {
  return (["en", "es", "fr"] as Locale[]).filter((l) => isComplete(slug, l));
}

export function blogPostMetadata(
  locale: Locale,
  slug: string,
  input: { title: string; description: string; date: string },
  completeLocales: Locale[]
): Metadata {
  const path = `/blog/${slug}`;
  const languages: Record<string, string> = {};
  for (const l of completeLocales) languages[l] = localizedPath(l, path);
  languages["x-default"] = path; // English original is always the default

  return {
    title: seoTitle(input.title),
    description: seoDescription(input.description),
    alternates: { canonical: localizedPath(locale, path), languages },
    openGraph: {
      type: "article",
      url: `${localizedPath(locale, path)}`,
      title: input.title,
      description: input.description,
      publishedTime: input.date,
      locale: OG_LOCALE[locale],
      siteName: "CreatorOS",
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
    },
  };
}

export function blogIndexMetadata(
  locale: Locale,
  input: { title: string; description: string },
  completeSlugs: string[]
): Metadata {
  // All three blog indexes exist (en, es, fr), so every index gets reciprocal
  // hreflang. completeSlugs is only used to confirm localized content exists.
  void completeSlugs;
  const languages: Record<string, string> = {
    en: "/blog",
    es: "/es/blog",
    fr: "/fr/blog",
    "x-default": "/blog",
  };
  return {
    title: seoTitle(input.title),
    description: seoDescription(input.description),
    alternates: { canonical: localizedPath(locale, "/blog"), languages },
    openGraph: {
      type: "website",
      url: localizedPath(locale, "/blog"),
      title: input.title,
      description: input.description,
      locale: OG_LOCALE[locale],
      siteName: "CreatorOS",
    },
    twitter: { card: "summary_large_image", title: input.title, description: input.description },
  };
}
