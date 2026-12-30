import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { BLOG_POSTS } from "@/lib/blog";
import { localizedPath } from "@/lib/i18n/seo";
import { isTranslationComplete } from "@/lib/blog-i18n";

// Only these paths have real /es and /fr routes. Blog posts are English-only
// in Phase 1, so no /es/blog or /fr/blog entries are emitted (they would not
// resolve and would be broken URLs in the sitemap).
const LOCALIZED_PATHS = [
  "/",
  "/pricing",
  "/all-in-one-creator-platform",
  "/linktree-alternative",
  "/kajabi-alternative",
  "/sell-digital-products",
  "/creator-booking",
  "/podcast-monetization",
  "/coach-booking",
  "/etsy-fee-calculator",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const posts: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const english: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/all-in-one-creator-platform`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/linktree-alternative`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/kajabi-alternative`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/sell-digital-products`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/creator-booking`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/podcast-monetization`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/coach-booking`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/link-in-bio-for-coaches`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/free-creator-checklist`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    // Free tool, deliberately above the blog: most likely to earn links.
    { url: `${SITE_URL}/etsy-fee-calculator`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...posts,
  ];

  // Mirrors only for paths that actually have /es and /fr pages.
  const localized = LOCALIZED_PATHS.flatMap((path) =>
    (["es", "fr"] as const).map((locale) => ({
      url: `${SITE_URL}${localizedPath(locale, path)}`,
      lastModified: now,
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : 0.7,
    }))
  );

  // Localized blog posts: only when the translation is complete and the
  // corresponding /es or /fr route resolves.
  const localizedBlog: MetadataRoute.Sitemap = (["es", "fr"] as const).flatMap((locale) =>
    BLOG_POSTS.filter((p) => isTranslationComplete(p.slug, locale)).map((p) => ({
      url: `${SITE_URL}${localizedPath(locale, `/blog/${p.slug}`)}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  );

  return [...english, ...localized, ...localizedBlog];
}
