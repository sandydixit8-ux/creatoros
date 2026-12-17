import type { Metadata } from "next";
import { LocalizedBlogIndex } from "@/components/blog/localized-blog-index";
import { sortedPosts } from "@/lib/blog-i18n";
import { blogUi } from "@/lib/i18n/blog-ui";
import { blogIndexMetadata } from "@/lib/i18n/blog-seo";

const locale = "es" as const;

const ui = blogUi[locale];

export const metadata: Metadata = blogIndexMetadata(
  locale,
  { title: `${ui.h1} | CreatorOS`, description: ui.sub },
  sortedPosts(locale).map((p) => p.slug)
);

export default function EsBlogIndexPage() {
  return <LocalizedBlogIndex locale={locale} />;
}
