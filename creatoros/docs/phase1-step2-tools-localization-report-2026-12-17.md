# Phase 1 — Step 2: Booking Form + Etsy Calculator Localization (2026-12-17)

No production deployment performed.

## Files changed

New:
- `src/lib/i18n/tools-ui.ts` — en/es/fr dictionaries for booking form + Etsy calculator strings (~65 keys/locale).
- `src/lib/i18n/tools-ui.test.ts` — completeness gate (identical keys, no empties, no English placeholders).

Modified:
- `src/components/tools/etsy-fee-calculator.tsx` — labels/hints/row labels/results/footnote/CTA translated via `useTranslation()`; blog footnote link locale-prefixed.
- `src/components/booking/public-booking.tsx` — step headings, placeholders, helper text, button, timezone note translated via `useTranslation()`.

## Coverage

- Booking form: "Book with X", 3 step headings, select-date/no-slots helpers, name/email/notes placeholders + aria-labels, confirm button, booking state, timezone note — localized in es/fr.
- Etsy calculator: country selector, 3 field labels + hints, 2 checkboxes + hints, all 6 fee-row labels, results panel, monthly projection panel, comparison note, Stripe note, CTA, footnote + link — localized in es/fr.
- Note: these are client components; translated strings live in the client bundle (verified by fetching the JS chunks for /es and /fr), not in server-rendered HTML.

## Tests (executed)

- `npx tsc --noEmit`: pass.
- `npx next build --webpack`: EXIT=0, compiled successfully.
- `npx vitest run`: 59/59 test files passed (incl. 3 tools-ui completeness tests).
- Local `next start` probes: en regression page renders "Where are you selling?"; es/fr client bundles contain localized strings; es/fr calculator pages HTTP 200.

## Remaining blockers (roadmap steps 3-7)

- Full legal translations (Privacy, Terms, Refund, Cookie) + counsel review.
- Locale-aware analytics.
- Complete end-to-end QA.
- Production deployment after explicit authorization.
- GSC indexing monitoring after deploy.
