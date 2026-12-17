// Per-locale SEO validation: canonical, reciprocal hreflang, sitemap and
// localized metadata coverage for the pages that exist in en/es/fr.

import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { localizedMetadata, localizedPath } from "@/lib/i18n/seo";
import sitemap from "@/app/sitemap";
import { SITE_URL } from "@/lib/constants";

const PAGES = [
  "/",
  "/pricing",
  "/sell-digital-products",
  "/all-in-one-creator-platform",
  "/linktree-alternative",
  "/kajabi-alternative",
  "/podcast-monetization",
  "/coach-booking",
  "/creator-booking",
  "/etsy-fee-calculator",
] as const;

const repoRoot = path.resolve(process.cwd(), "src/app");
const routeFile = (locale: string, page: string) =>
  page === "/"
    ? path.join(repoRoot, locale, "page.tsx")
    : path.join(repoRoot, locale, page.slice(1), "page.tsx");

describe("per-locale SEO validation", () => {
  it("emits correct canonical + reciprocal hreflang for every locale", () => {
    for (const page of PAGES) {
      for (const locale of ["en", "es", "fr"] as const) {
        const m = localizedMetadata(locale, page, {
          title: `Title ${locale}`,
          description: `Description ${locale}`,
        });
        expect(m.alternates?.canonical).toBe(localizedPath(locale, page));
        const langs = m.alternates?.languages as Record<string, string>;
        expect(langs).toEqual({
          en: page,
          es: localizedPath("es", page),
          fr: localizedPath("fr", page),
          "x-default": page,
        });
        expect(m.openGraph?.locale).toBe(
          locale === "en" ? "en_US" : locale === "es" ? "es_ES" : "fr_FR"
        );
        expect(m.openGraph?.url).toBe(m.alternates?.canonical);
      }
    }
  });

  it("every hreflang URL resolves to an actual route file", () => {
    for (const page of PAGES) {
      // English lives at the root, not under an /en directory.
      const enRoute = page === "/" ? path.join(repoRoot, "page.tsx") : path.join(repoRoot, page.slice(1), "page.tsx");
      expect(fs.existsSync(enRoute), `en${page}`).toBe(true);
      expect(fs.existsSync(routeFile("es", page)), `es${page}`).toBe(true);
      expect(fs.existsSync(routeFile("fr", page)), `fr${page}`).toBe(true);
    }
  });

  it("does not reference non-existent blog locales", () => {
    for (const page of PAGES) {
      const m = localizedMetadata("es", page, { title: "t", description: "d" });
      const langs = JSON.stringify(m.alternates?.languages);
      expect(langs).not.toContain("/es/blog");
      expect(langs).not.toContain("/fr/blog");
    }
  });

  it("sitemap contains localized URLs only for existing routes", () => {
    const urls = sitemap().map((e) => e.url);
    for (const page of PAGES) {
      expect(urls).toContain(`${SITE_URL}${page}`);
      expect(urls).toContain(`${SITE_URL}${localizedPath("es", page)}`);
      expect(urls).toContain(`${SITE_URL}${localizedPath("fr", page)}`);
    }
    // Localized blog URLs are now present (only for complete translations).
    expect(urls.some((u) => u.includes(`${SITE_URL}/es/blog/`))).toBe(true);
    expect(urls.some((u) => u.includes(`${SITE_URL}/fr/blog/`))).toBe(true);
    expect(new Set(urls).size).toBe(urls.length); // no duplicate URLs
  });
});
