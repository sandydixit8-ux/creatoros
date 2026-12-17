# Phase 1 — Option A + locale wiring progress (2026-12-17, update 2)

## Completed this pass

### Translation dictionaries (en/es/fr)
- Central dictionaries expanded to ~85 keys/locale (`src/lib/i18n/messages/{en,es,fr}.ts`):
  nav, CTAs, footer links, hero, trust items, why/problems, workflow, pricing
  (h1/sub/note), FAQ (8 q/a), auth (register/login/forgot/reset/verify),
  legal shell (draft notice, last-updated).
- `src/lib/i18n/index.ts` — `t(locale, key)` with English fallback.
- `src/lib/i18n/useTranslation.ts` — client hook.
- `src/lib/i18n/server.ts` — server `getT()`: reads `x-cr-locale` header set by
  proxy.ts from the URL prefix (/es, /fr), falls back to cookie then English.
- `src/lib/i18n/translation-completeness.test.ts` — automated gate: identical
  key sets across locales, no empty values, no English placeholders in es/fr
  (with a small allow-list of loan words: Blog, Contact), all wired keys present.

### Components wired (render translated text on /es and /fr)
- `src/app/page.tsx` (homepage) — hero H1/sub/CTAs, trust items (4),
  why cards (3), workflow titles (5), pricing h1/sub/note, guides intro,
  final CTA — all via `t()` from `getT()`.
- `src/app/pricing/page.tsx` — h1/sub via `getT()`.
- `src/components/marketing/site-header.tsx` — nav + Sign in + Start for Free.
- `src/components/layout/site-footer.tsx` — all link labels; now a client
  component; SOCIALS data moved to `src/components/layout/socials.ts` so the
  server-rendered JSON-LD still uses the same source of truth.
- `src/components/marketing/faq.tsx` — FAQ q/a from dictionary keys.
- `src/components/auth/auth-form.tsx` — register/login labels, placeholders,
  submit buttons, consent text/helper.
- `src/components/auth/login/page.tsx`, `register/page.tsx` — shell headings,
  links via `getT()`.
- `src/components/auth/forgot-password-form.tsx`, `reset-password-form.tsx`,
  `verify-email-form.tsx` — labels/buttons/success messages.
- `src/components/legal/legal-page.tsx` — draft notice + last-updated via `getT()`.
- `src/proxy.ts` — sets `x-cr-locale: es|fr|en` from URL prefix; makes first
  response on /es, /fr render in the right language (no cookie needed).
- `src/app/layout.tsx` — `<html lang>` now set server-side from `x-cr-locale`
  (es/fr/en); still mounts LocaleHtmlSync + cookie detection script for clients.

### Verified (actually executed)
- `npx tsc --noEmit`: pass (0 errors).
- `npx next build --webpack` (NEXT_PUBLIC_SITE_URL=https://usecreatoros.co): pass, EXIT=0.
- `npx vitest run`: 56/56 test files passed (new translation-completeness gate included).
- Local `next start` + curl probes (port 3112):
  - `/es` → `<html lang="es">`, Spanish hero + nav rendered.
  - `/fr` → `<html lang="fr">`, French hero + nav rendered.
  - `/es/pricing` → "Precios sencillos y transparentes".
  - `/fr/pricing` → "Tarifs simples et transparents".
  - `/` → `<html lang="en">` (English regression OK).

## Still missing (reported honestly)
- Feature/landing page bodies (sell-digital-products, all-in-one, linktree,
  kajabi, etsy-fee-calculator, podcast, coach-booking, creator-booking): the
  /es and /fr stubs re-export English pages — bodies remain English.
- Blog posts (25) and blog routes under /es, /fr: not created/translated.
- Full legal prose (Privacy, Terms, Refund, Cookie) not translated; only the
  shell notice is. Legal translations still require counsel review.
- Public booking form strings not wired.
- Option B per-locale SEO metadata/canonical/hreflang: not done.
- Analytics locale capture: not done.

No production deployment was performed.
