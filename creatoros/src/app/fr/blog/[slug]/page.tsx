import type { Metadata } from "next";
import { LocalizedBlogPost, localizedPostParams } from "@/components/blog/localized-blog-post";
import { getPost, isTranslationComplete } from "@/lib/blog-i18n";
import { blogPostMetadata } from "@/lib/i18n/blog-seo";

const locale = "fr" as const;

export function generateStaticParams() {
  return localizedPostParams(locale);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isTranslationComplete(slug, locale)) return { title: "Not found" };
  const post = getPost(slug, locale)!;
  return blogPostMetadata(
    locale,
    slug,
    { title: post.title, description: post.description, date: post.date },
    ["en", "es", "fr"]
  );
}

export default async function FrBlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <LocalizedBlogPost locale={locale} slug={slug} />;
}
