# Phase 1 i18n Audit — CreatorOS (English default, es, fr)

Date: 2026-12-17
Scope: audit only (no code changes). This feeds the Phase 1 implementation plan.

## 1. Existing architecture

- Framework: Next.js 16.5.0 (App Router), React 19, TypeScript. No i18n framework installed (no next-intl, react-intl, i18next, Lingui). No `src/middleware.ts`; in this Next version the middleware was renamed to `proxy` (`src/proxy.ts`, exports `proxy`, matcher lines ~110–114).
- Routing: file-system App Router. Public marketing pages live directly under `src/app/` (see inventory). Internal `/app/*` dashboard is session-guarded; `/auth/*` auth pages; `/api/*` server routes; `/u/[username]`, `/blog`, `/store`, `/l/[slug]` dynamic routes.
- Data: SQLite via `src/lib/db` (no ORM). Auth: HMAC-signed session cookie (`creatoros_session`, 30-day TTL).
- Locale-related existing behavior: country-based pricing (cf-ipcountry → GBP for UK visitors via `src/lib/geo.ts`, `src/lib/plans-meta.ts`), timezone detection in booking form. No Accept-Language handling anywhere.
- `html lang="en"` hardcoded in `src/app/layout.tsx:129`; manifest `lang: "en"`; all `Intl.*` formatting pinned to English locales (en-US/en-GB/en-IN/en-CA).

## 2. Public pages inventory (route → copy source)

All public marketing copy is hardcoded English in JSX literals or data arrays.

| Route | File | Copy location |
|---|---|---|
| `/` (homepage) | `src/app/page.tsx` + `src/components/marketing/{hero-product,site-header,faq}.tsx` | Inline JSX + `src/lib/plans-meta.ts` (plan names/tags/CTAs) + `src/components/marketing/faq.tsx` DEFAULT_FAQ (8 Q&As) |
| `/pricing` | `src/app/pricing/page.tsx` | Inline + plans-meta + faq |
| `/sell-digital-products` | `src/app/sell-digital-products/page.tsx` | Inline |
| `/all-in-one-creator-platform` | `src/app/all-in-one-creator-platform/page.tsx` | Inline |
| `/linktree-alternative` | `src/app/linktree-alternative/page.tsx` | Inline + comparison tables |
| `/kajabi-alternative` | `src/app/kajabi-alternative/page.tsx` | Inline + comparison tables |
| `/etsy-fee-calculator` | `src/app/etsy-fee-calculator/page.tsx` + `src/components/tools/etsy-fee-calculator.tsx` | Inline + FAQ array in page |
| `/podcast-monetization` | `src/app/podcast-monetization/page.tsx` | Inline |
| `/coach-booking` | `src/app/coach-booking/page.tsx` | Inline |
| `/creator-booking` | `src/app/creator-booking/page.tsx` | Inline |
| `/blog`, `/blog/[slug]` | `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` + `src/lib/blog.ts` (25 posts) | All copy in `src/lib/blog.ts` (titles, descriptions, headings, paragraphs, bullets, link labels, CTA text) |
| `/contact`, `/terms`, `/privacy`, `/refund-policy`, `/cookie-policy` | `src/app/(legal)/*` + `src/components/legal/legal-page.tsx`, `src/components/legal/legal-info.ts` | Full English prose; marked noindex drafts ("Draft pending legal review.") |
| `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/verify-email` | `src/components/auth/{auth-form,forgot-password-form,reset-password-form,verify-email-form}.tsx` | Inline labels, placeholders, buttons, validation, consent text |
| `/login`, `/signup` | redirect stubs to `/auth/login`, `/auth/register` | — |
| `/offline`, `/brand-reveal`, not-found | inline | Offlines/brand-reveal noindex |
| 404/legal shell strings | various | "Draft pending legal review.", "Last updated: {date}" etc. |

Server-side English strings (API error/validation messages) also exist, e.g. auth register/login routes, booking routes, store forms (dashboard-only, out of Phase 1 scope: prompt says Phase 1 = public website only).

## 3. Existing SEO surface

- Root layout metadata (`src/app/layout.tsx`): default title template "%s | CreatorOS", description, keywords, openGraph (locale en_US), twitter, robots, `alternates.canonical: "/"`, `alternates.languages: { "en-GB": "/", "en-US": "/", "x-default": "/" }` — all pointing at same URL.
- `<html lang="en">` hardcoded (layout:129).
- Per-page metadata: each marketing page sets `title`, `description`, `alternates: { canonical: "/<path>" }`, some with `openGraph` (sell-digital-products, all-in-one-creator-platform, linktree-alternative, kajabi-alternative, etsy-fee-calculator, podcast-monetization, coach-booking, creator-booking). Blog post metadata (`generateMetadata`) sets canonical + languages (en-GB/en-US/x-default) + openGraph article.
- `src/app/sitemap.ts`: single set of URLs (/, /pricing, /all-in-one-creator-platform, /linktree-alternative, /kajabi-alternative, /sell-digital-products, /creator-booking, /podcast-monetization, /coach-booking, /etsy-fee-calculator, /blog, 25 blog posts). No es/fr entries.
- `src/app/robots.ts`: allow all, disallow /app/, /api/, /store/receipt/, /auth/ (sitemap: SITE_URL/sitemap.xml).
- OG/Twitter images via file conventions (`src/app/opengraph-image.tsx`, `twitter-image.tsx`), alt/tagline hardcoded English.
- JSON-LD: root (Organization, WebSite inLanguage en-US, SoftwareApplication); blog posts (BlogPosting, FAQPage, BreadcrumbList); etsy-fee-calculator (FAQPage, WebApplication). All hardcoded English.
- Legal/contact pages: noindex drafts.

## 4. Forms & user-facing strings (public)

- Signup (`src/components/auth/auth-form.tsx`): labels "Name"/"Email"/"Password", placeholders, buttons "Create account"/"Log in", consent text + helper, validation messages.
- Login: same form mode=login; MFA step strings; forgot/reset/verify password form strings.
- Bio-page public forms (subscribe, product purchase): placeholders, consent text, buttons.
- Booking public form (step headings, placeholders, helper, errors).
- Search input (leads page, dashboard-only).

## 5. Analytics / consent (relevant for tracking by language)

- Consent infra exists: `src/lib/consent.ts`, banner, `/api/consent`, consent receipt cookie; default no analytics.
- First-party marketing page views: `SiteViewBeacon` → `/api/site-view` (no consent gate; aggregate only).
- Bio-page tracking: `/api/track` (page_view, link_click, engagement) — consent-gated.
- Funnel events: signup_completed, checkout_started, purchase_completed (platform-owned).
- Third-party tags (GA4/GTM/Ads/Meta/ Clarity) consent-gated via `ThirdPartyTags`.
- No language dimension currently.

## 6. Gaps for es/fr

1. No i18n runtime; all copy inline.
2. No locale routes; `html lang="en"` fixed.
3. No es/fr in alternates.languages, openGraph.locale, manifest lang, sitemap.
4. All metadata strings hardcoded English.
5. Hardcoded English strings in nav, footer, hero, FAQ, plan data, blog content (25 posts).
6. Auth form copy, booking form copy, legal page copy.
7. Next.js version caveat: read `node_modules/next/dist/docs` before using new APIs (e.g., proxy/middleware rename confirmed).

## 7. Recommended approach (summary)

- Path-based locale routing: default `/` = en; `/es/*`, `/fr/*` prefixes. Language persisted (cookie/localStorage) + browser detection (navigator.language / Accept-Language via proxy). English fallback.
- Centralized dictionaries: e.g. `src/lib/i18n/` with message catalogs (en/es/fr) and a `t()`/`useT()` helper; avoid duplicating components per language.
- Reuse existing components; swap copy via dictionary lookups rather than component duplication.
- SEO: per-locale metadata via generateMetadata per locale route or a shared helper; hreflang en/es/fr/x-default; sitemap entries for each locale; canonical per locale.
- Analytics: track language dimension (visitor language from cookie/URL) in existing first-party events; respect consent gating for new tracking.
- Legal pages & auth pages: translate only public-facing per prompt; legal pages are noindex drafts — treat as lower priority.
- Phase 1 scope: homepage, pricing, features (all-in-one-creator-platform), other marketing pages listed in §2, plus nav/footer; auth forms (signup/login entry) per prompt item 8.

This report is saved at `creatoros/docs/phase1-i18n-audit-2026-12-17.md`.
