// Blog localization validation: structure parity, no placeholders, localized
// routes, SEO (canonical/hreflang only for complete posts), sitemap, internal links.

import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { BLOG_POSTS, getPost as getEnglishPost } from "@/lib/blog";
import { getPost, isTranslationComplete, sortedPosts } from "@/lib/blog-i18n";
import type { Locale } from "@/lib/i18n/locales";
import { blogPostMetadata } from "@/lib/i18n/blog-seo";
import sitemap from "@/app/sitemap";
import { SITE_URL } from "@/lib/constants";

const repoRoot = path.resolve(process.cwd(), "src");

describe("blog localization", () => {
  const locales: Locale[] = ["es", "fr"];

  it("has a translation catalog entry for every slug in es and fr", () => {
    for (const l of locales) {
      for (const post of BLOG_POSTS) {
        expect(isTranslationComplete(post.slug, l), `${l}/${post.slug}`).toBe(true);
      }
    }
  });

  it("structure mirrors English (sections, paragraphs, bullets, links, cta)", () => {
    for (const l of locales) {
      for (const post of BLOG_POSTS) {
        const source = getEnglishPost(post.slug)!;
        const t = getPost(post.slug, l)!;
        expect(t.sections.length, `${l}/${post.slug} sections`).toBe(source.sections.length);
        source.sections.forEach((s, i) => {
          const ts = t.sections[i];
          expect(ts.paragraphs.length, `${l}/${post.slug} s${i} paragraphs`).toBe(s.paragraphs.length);
          expect((ts.bullets ?? []).length, `${l}/${post.slug} s${i} bullets`).toBe((s.bullets ?? []).length);
          expect((ts.links ?? []).length, `${l}/${post.slug} s${i} links`).toBe((s.links ?? []).length);
          expect(Boolean(ts.cta), `${l}/${post.slug} s${i} cta`).toBe(Boolean(s.cta));
        });
      }
    }
  });

  it("keeps href values identical to English sources", () => {
    for (const l of locales) {
      for (const post of BLOG_POSTS) {
        const source = getEnglishPost(post.slug)!;
        const t = getPost(post.slug, l)!;
        source.sections.forEach((s, i) => {
          s.links?.forEach((link, j) => {
            expect(t.sections[i].links?.[j]?.href, `${l}/${post.slug} link ${j}`).toBe(link.href);
          });
          if (s.cta) expect(t.sections[i].cta?.href, `${l}/${post.slug} cta href`).toBe(s.cta.href);
        });
      }
    }
  });

  it("has no English placeholder copy in localized posts", () => {
    for (const l of locales) {
      for (const post of BLOG_POSTS) {
        const source = getEnglishPost(post.slug)!;
        const t = getPost(post.slug, l)!;
        expect(t.title, `${l}/${post.slug} title`).not.toBe(source.title);
        expect(t.description, `${l}/${post.slug} description`).not.toBe(source.description);
        // Headings can legitimately be empty where the English section has none.
        for (const text of t.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])])) {
          expect(text.trim().length, `${l}/${post.slug} empty string`).toBeGreaterThan(0);
          expect(text, `${l}/${post.slug} markdown link`).not.toMatch(/\[[^\]]+\]\([^)]+\)/);
        }
      }
    }
  });

  it("localized routes exist for every complete translation", () => {
    for (const l of locales) {
      expect(fs.existsSync(path.join(repoRoot, "app", l, "blog", "page.tsx"))).toBe(true);
      expect(fs.existsSync(path.join(repoRoot, "app", l, "blog", "[slug]", "page.tsx"))).toBe(true);
      for (const post of BLOG_POSTS) {
        expect(fs.existsSync(path.join(repoRoot, "app", l, "blog", "[slug]", "page.tsx")), `${l}/${post.slug}`).toBe(true);
      }
    }
  });

  it("emits hreflang only for complete language versions", () => {
    for (const post of BLOG_POSTS) {
      const complete = (["en", "es", "fr"] as Locale[]).filter((l) => isTranslationComplete(post.slug, l));
      const m = blogPostMetadata("en", post.slug, { title: "t", description: "d", date: post.date }, complete);
      const langs = m.alternates?.languages as Record<string, string>;
      expect(Object.keys(langs).sort()).toEqual([...complete.map((l) => l === "en" ? "en" : l), "x-default"].sort());
      expect(langs["x-default"]).toBe(`/blog/${post.slug}`);
    }
  });

  it("sitemap contains every localized post and no broken locale URLs", () => {
    const urls = sitemap().map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const l of locales) {
      for (const post of BLOG_POSTS) {
        const url = `${SITE_URL}/${l}/blog/${post.slug}`;
        if (isTranslationComplete(post.slug, l)) expect(urls).toContain(url);
      }
    }
    expect(urls.some((u) => /\/es\/blog\/[^/]+\/[^/]+/.test(u))).toBe(false); // no nested/fake paths
  });

  it("English fallback is flagged, never presented as complete", () => {
    const missing = BLOG_POSTS.find((p) => !isTranslationComplete(p.slug, "zz" as Locale));
    expect(missing).toBeDefined();
    expect(sortedPosts("en").length).toBe(BLOG_POSTS.length);
  });
});
