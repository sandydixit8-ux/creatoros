import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { getPost, BLOG_POSTS, sortedPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not found" };
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${post.slug}`,
      languages: {
        "en-GB": `/blog/${post.slug}`,
        "en-US": `/blog/${post.slug}`,
        "x-default": `/blog/${post.slug}`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Cross-link every post to three others, preferring the same tag. This is the
  // internal-link graph search engines and readers both use; without it the
  // blog is a set of orphan pages that only the sitemap points at.
  const allPosts = sortedPosts();
  const relatedPosts = [
    ...allPosts.filter((p) => p.slug !== post.slug && p.tag === post.tag),
    ...allPosts.filter((p) => p.slug !== post.slug && p.tag !== post.tag),
  ].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: "Sandeep Dixit", url: SITE_URL },
    publisher: { "@type": "Organization", name: "CreatorOS", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    keywords: post.tag,
  };

  // FAQ schema for posts with an FAQ section
  const faqSection = post.sections.find((s) => s.heading === "FAQ");
  const faqJsonLd = faqSection
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: (faqSection.bullets ?? []).map((b) => {
          const [q, ...a] = b.split(": ");
          return {
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a.join(": ") },
          };
        }),
      }
    : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
    ],
  };

  return (
    <div className="min-h-screen bg-night-950 text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    {faqJsonLd && (
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    )}
      <SiteHeader />

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex items-center gap-3 text-xs font-medium text-ink-muted">
          <Link href="/blog" className="transition-colors hover:text-ink">
            Blog
          </Link>
          <span aria-hidden>·</span>
          <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-2.5 py-1 text-brand-300">
            {post.tag}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">{post.title}</h1>
        <p className="mt-4 text-lg text-ink-secondary">{post.description}</p>
        <div className="mt-4 flex items-center gap-3 text-sm text-ink-muted">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </time>
          <span aria-hidden>·</span>
          <span>{post.readingMinutes} min read</span>
        </div>

        <article className="mt-12 space-y-10">
          {post.sections.map((section, i) => (
            <section key={i}>
              {section.heading && (
                <h2 className="text-xl font-semibold text-ink sm:text-2xl">{section.heading}</h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j} className="mt-4 leading-relaxed text-ink-secondary">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-ink-secondary">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.links && (
                <ul className="mt-4 space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-2 rounded-lg text-brand-300 underline-offset-4 transition-colors hover:text-brand-200 hover:underline"
                      >
                        {link.label}
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {section.cta && (
                <aside
                  data-testid="blog-cta"
                  className="mt-8 rounded-2xl border border-brand-500/30 bg-gradient-to-r from-brand-600/15 to-cyan-500/10 p-6 sm:p-8"
                >
                  <p className="text-lg font-semibold text-ink sm:text-xl">{section.cta.heading}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {section.cta.body}
                  </p>
                  <Link
                    href={section.cta.href}
                    className="btn-primary mt-5 inline-flex px-6 py-3 text-base"
                  >
                    {section.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  {section.cta.note && (
                    <p className="mt-3 text-xs text-ink-muted">{section.cta.note}</p>
                  )}
                </aside>
              )}
            </section>
          ))}
        </article>

        {relatedPosts.length > 0 && (
          <section aria-labelledby="related-reading" className="mt-14">
            <h2 id="related-reading" className="text-xl font-semibold text-ink">
              Related reading
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedPosts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-brand-500/40"
                  >
                    <span className="text-xs font-medium text-brand-300">{p.tag}</span>
                    <span className="mt-2 text-sm font-semibold text-ink group-hover:text-brand-300">
                      {p.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-10 flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-lg font-bold text-brand-300">
            S
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Sandeep Dixit</p>
            <p className="text-xs text-ink-muted">Founder, CreatorOS · Ridhyansh Tech Infra Private Limited</p>
            <p className="mt-1 text-xs text-ink-secondary">
              Builds tools for creators who want to own their audience and revenue. Writes about fees, platforms, and selling digital products.
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-brand-500/30 bg-gradient-to-r from-brand-600/20 to-cyan-500/10 p-8 text-center">
          <p className="text-lg text-ink">Put it into practice with CreatorOS.</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
            One platform for your bio page, store, courses, bookings, email and analytics.
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/auth/register" className="btn-primary px-7 py-3 text-base">
              Start for Free <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href={post.related}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3 text-base font-medium text-ink transition-colors hover:bg-white/10"
            >
              Learn more
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
