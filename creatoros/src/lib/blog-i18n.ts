// Locale-aware blog data. English stays the source of truth; es/fr catalogs
// are merged in only for posts that have a verified complete translation.
// A missing translation is reported, never silently presented as complete.

import { BLOG_POSTS, getPost as getSourcePost, sortedPosts as sortedSourcePosts, type BlogPost, type BlogSection } from "./blog";
import type { Locale } from "./i18n/locales";
import type { BlogCatalog, BlogTranslation } from "./i18n/blog-types";
import { blogEsA } from "./i18n/blog-es-a";
import { blogEsB } from "./i18n/blog-es-b";
import { blogFrA } from "./i18n/blog-fr-a";
import { blogFrB } from "./i18n/blog-fr-b";

const CATALOGS: Record<"es" | "fr", BlogCatalog> = {
  es: { ...blogEsA, ...blogEsB },
  fr: { ...blogFrA, ...blogFrB },
};

/** A translation is complete only if its structure mirrors the English post. */
export function isTranslationComplete(slug: string, locale: Locale): boolean {
  if (locale === "en") return true;
  const source = getSourcePost(slug);
  const t = CATALOGS[locale]?.[slug];
  if (!source || !t) return false;
  if (!t.title?.trim() || !t.description?.trim() || !t.tag?.trim()) return false;
  if (t.sections.length !== source.sections.length) return false;
  return source.sections.every((s, i) => {
    const ts = t.sections[i];
    if (!ts) return false;
    if ((s.paragraphs?.length ?? 0) !== (ts.paragraphs?.length ?? 0)) return false;
    if ((s.bullets?.length ?? 0) !== (ts.bullets?.length ?? 0)) return false;
    if ((s.links?.length ?? 0) !== (ts.links?.length ?? 0)) return false;
    if (Boolean(s.cta) !== Boolean(ts.cta)) return false;
    return true;
  });
}

/** Build a localized post by merging English structure with translated copy. */
export function getPost(slug: string, locale: Locale = "en"): BlogPost | undefined {
  const source = getSourcePost(slug);
  if (!source) return undefined;
  if (locale === "en") return source;
  const t: BlogTranslation | undefined = CATALOGS[locale]?.[slug];
  if (!t || !isTranslationComplete(slug, locale)) return source; // English fallback (flagged by isTranslationComplete)

  const sections: BlogSection[] = source.sections.map((s, i) => {
    const ts = t.sections[i];
    return {
      ...s,
      heading: ts.heading ?? s.heading,
      paragraphs: ts.paragraphs ?? s.paragraphs,
      bullets: ts.bullets ?? s.bullets,
      links: s.links?.map((l, j) => ({ ...l, label: ts.links?.[j]?.label ?? l.label })),
      cta: s.cta
        ? {
            ...s.cta,
            heading: ts.cta?.heading ?? s.cta.heading,
            body: ts.cta?.body ?? s.cta.body,
            label: ts.cta?.label ?? s.cta.label,
            note: ts.cta?.note ?? s.cta.note,
          }
        : undefined,
    };
  });

  return { ...source, title: t.title, description: t.description, tag: t.tag, sections };
}

/** Posts available in a locale (complete translations only). */
export function sortedPosts(locale: Locale = "en"): BlogPost[] {
  if (locale === "en") return sortedSourcePosts();
  return sortedSourcePosts()
    .filter((p) => isTranslationComplete(p.slug, locale))
    .map((p) => getPost(p.slug, locale)!);
}

export { BLOG_POSTS };
