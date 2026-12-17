# Phase 1 — Option A Progress Report (2026-12-17)

Scope: Option A — complete real Spanish and French translations for the
public website surfaces listed in the task. This report covers what was done
in this pass, what is translated via centralized dictionaries, and what
remains (documented as missing items).

## Files changed

New:
- `creatoros/src/lib/i18n/locales.ts` — locale list (en/es/fr), path parsing, cookie utils.
- `creatoros/src/lib/i18n/index.ts` — dictionary access (`t(locale, key)` with en fallback).
- `creatoros/src/lib/i18n/useTranslation.ts` — client hook `useTranslation()` returning `{ locale, t }`.
- `creatoros/src/lib/i18n/messages/en.ts`, `es.ts`, `fr.ts` — translation dictionaries (66 keys each).
- `creatoros/src/components/language/LanguageSwitcher.tsx` — language dropdown (header + footer).
- `creatoros/src/components/language/LocaleHtmlSync.tsx` — keeps `<html lang>` in sync with locale path.
- `creatoros/src/app/es/**` and `creatoros/src/app/fr/**` — re-export stubs for 10 static pages (home, pricing, sell-digital-products, all-in-one-creator-platform, linktree-alternative, kajabi-alternative, etsy-fee-calculator, podcast-monetization, coach-booking, creator-booking).

Modified:
- `creatoros/src/app/layout.tsx` — locale cookie init script; `<LocaleHtmlSync />`; root metadata alternates now include es/fr.
- `creatoros/src/app/sitemap.ts` — sitemap now mirrors every English URL under /es and /fr.
- `creatoros/src/components/marketing/site-header.tsx` — nav labels, "Sign in", "Start for Free" now come from dictionaries.
- `creatoros/src/components/layout/site-footer.tsx` — all link labels now come from dictionaries.
- `creatoros/src/components/marketing/faq.tsx` — FAQ q/a now come from dictionary keys.

## Translation coverage (via centralized dictionaries)

Translated keys (en/es/fr all three locales):
- nav: features, product, pricing, blog, faq
- CTAs: startFree, seePricing, signIn
- footer links: allInOne, linktree, kajabi, sellDigital, bookings, podcast, coachBooking, terms, privacy, refundPolicy, cookiePolicy, contact, sampleCreator
- homepage hero: heroH1, heroH1Sub, heroSub
- pricing: h1, sub
- FAQ: 8 Q + 8 A (faq1q..faq8a)
- auth forms: regName, regNamePh, regEmail, regEmailPh, regPassword, regPasswordPh, regCreate, regConsent, regHelper, loginWelcome, loginSub, loginForgot, loginCreateAccount, forgotSend, forgotSuccess, resetNewPassword, resetConfirm, resetSet, verifyVerified
- legal shell: legal.draft, legal.lastUpdated

## Missing items (still English, not yet translated)

These were identified in the audit but are NOT yet wired to dictionaries:
- Homepage: trust items (4), why cards (3), workflow cards (5), pricing section summary strings, guides intro, final CTA strings.
- Pricing page: H1/sub are in dictionaries (pricing.h1, pricing.sub) but the pricing page JSX still shows hardcoded English ("Simple, transparent pricing", "Start free. Upgrade when you grow. Cancel anytime.") — wiring pending (page is a server component; needs a server-safe translation lookup).
- Auth forms (auth-form.tsx, forgot-password-form.tsx, reset-password-form.tsx, verify-email-form.tsx) — labels/placeholders/buttons/consent/validation strings not yet wired.
- Booking public form strings (step headings, placeholders, helper, errors).
- Legal pages prose (full translations) — only the shell strings (legal.draft, legal.lastUpdated) are in dictionaries.
- Blog posts (25 posts) — all copy remains English; no es/fr blog routes were created.
- Feature pages (sell-digital-products, all-in-one-creator-platform, linktree-alternative, kajabi-alternative, etsy-fee-calculator, podcast-monetization, coach-booking, creator-booking) — bodies remain English.
- Per-locale SEO metadata (Option B) — not yet: es/fr page titles/descriptions, canonical per locale, per-page hreflang en/es/fr/x-default, sitemap entries (sitemap mirrors added, but canonicals still English).

## Test results

- `npx tsc --noEmit`: pass (0 errors).
- `npx next build --webpack`: pass (✓ Compiled successfully).
- `npx vitest run`: 55 test files, all passed (55 passed, 0 failed).
- blog.test.ts (4 tests): pass (unique slugs, valid dates, no markdown links in prose, link targets exist).

## Notes / risks

- Legal translations (Privacy Policy, Terms) still require proper legal review before publication (per task safeguard).
- The FAQ component now renders q/a from dictionary keys for the default FAQ; custom `items` prop is ignored for text (only used if provided elsewhere — currently no usages pass custom items).
- The es/fr stub pages re-export English pages, so they display English copy until each page's JSX is rewired to dictionaries.

Next: wire remaining copy (pricing H1/sub via server-safe translation, auth forms, homepage sections, legal shell, blog posts) then Option B (SEO metadata/hreflang per locale). Deployment not done (awaiting explicit authorization).
