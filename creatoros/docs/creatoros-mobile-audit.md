# CreatorOS — Mobile-First Responsive Audit

Date: 2026-11-03
Scope: existing CreatorOS codebase (`creatoros/`) — no separate demo app, no framework change.
Framework: Next.js 16 (App Router) · React 19 · Tailwind CSS 4.

Status legend:

- **Implemented + verified** — change is in the working tree and covered by a test that ran.
- **Implemented, unverified** — change is in the tree but no test exercises it yet.
- **Defective** — reproduced problem, not yet fixed.
- **Not audited** — module has not been reviewed for mobile behaviour.
- **Blocked** — cannot be verified without an external resource.

This document records only what was actually inspected and run. Nothing here was deployed; the mobile changes are uncommitted at the time of writing.

---

## 1. Breakpoints and layout rules

| Token | Width | Use |
| --- | --- | --- |
| `xs` (small phone) | 320–374 px | minimum supported width |
| `sm` | 375–430 px | standard phones |
| `md` | 431–767 px | large phones / small tablets |
| `lg` | 768–1023 px | tablet |
| `xl` | 1024–1439 px | laptop |
| `2xl` | 1440 px+ | desktop |

Tailwind's default `sm: 640`, `md: 768`, `lg: 1024` thresholds were kept — the app already used them in 40+ places, and renaming them would have changed the desktop layout. The device widths above map onto those thresholds rather than replacing them.

Rules applied:

- Fluid containers (`w-full`, `max-w-*`) instead of fixed widths.
- Cards stack vertically below `sm`; grids use `sm:grid-cols-2` and above.
- A responsive grid always declares `grid-cols-1` at the base. Without it the implicit track grows to the widest child's min-content, which only overflows once a real long value is in the database.
- No page-level horizontal scrolling; wide data tables scroll inside their own card.
- Buttons and inputs are at least 44 × 44 px below `sm` only, so desktop density is unchanged.
- `min-h-dvh` instead of `min-h-screen` so mobile browser chrome does not clip the page.

---

## 2. Findings and fixes

### 2.1 Global shell

| # | Defect (reproduced) | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| G-1 | Buttons below `sm` were ~36 px tall; inputs ~38 px. Below the WCAG 2.2 AA 44 px target. | High | `globals.css` media query at `max-width: 639px` sets `min-height: 44px` on `.btn*` and `.input`; inputs also get `font-size: 16px` so iOS Safari stops zooming on focus. | Implemented + verified (responsive suite; visual inspection) |
| G-2 | Several marketing pages put absolutely-positioned glow blobs (`w-[720px]`) outside the content box, producing sideways scroll on phones. | High | `overflow-x: clip` on the root element. Putting it only on `body` was not enough: browsers do not propagate `clip` from `body` to the viewport, so the page could still be panned into 176 px of empty space on `/app/admin`. | Implemented + verified (9-width public-route test) |
| G-3 | No visible keyboard focus style outside components that defined one. | Medium | `:where(a, button, input, select, textarea, summary):focus-visible` outline in brand colour. | Implemented + verified (E2E focus assertions) |
| G-4 | No reduced-motion handling. | Medium | `prefers-reduced-motion: reduce` disables animations/transitions and forced smooth scroll. | Implemented, unverified by automation (CSS only) |
| G-5 | `viewportFit` not set, so the page did not extend under the notch. | Low | `viewport.viewportFit: "cover"` in the root layout. | Implemented + verified (build + manifest) |

### 2.2 Navigation

| # | Defect | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| N-1 | No bottom navigation for signed-in creators; every section required opening the drawer. | Medium | New `mobile-tab-bar.tsx` with five existing destinations: Home, Bio, Store, Analytics, Settings. Mounted only in `/app` layout, hidden at `lg`. | Implemented + verified (`responsive.spec.ts` taps Analytics and lands on the real page; 44 px target measured) |
| N-2 | Dashboard drawer did not trap focus, did not restore it, and locked scrolling only on `body` (ineffective on iOS Safari). | High | `app-mobile-nav.tsx`: focus moves into the drawer, Tab cycles inside, Escape closes, focus returns to the trigger, both `body` and `documentElement` locked and restored. | Implemented + verified (focus trap/restore test) |
| N-3 | Marketing header menu did not close on Escape, did not lock scroll, did not restore focus, and its items were 40 px tall. | Medium | `site-header.tsx`: Escape handler, scroll lock, focus restore, `min-h-11` items, menu scrolls inside `100dvh`. | Implemented + verified (`marketing.spec.ts` mobile drawer test) |
| N-4 | Consent banner could cover the new bottom tab bar for first-time visitors. | High (navigation blocked) | Banner publishes `--consent-height` on `documentElement`; tab bar sits at `bottom: var(--consent-height, 0px)`. | Implemented + verified (test failed before the fix, passed after) |

### 2.3 Dashboard

| # | Defect | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| D-1 | Header action row (`View bio page` + `Build bio page`) overflowed a 320 px screen. | High | Actions stack full-width below `sm`, sit side by side from `sm`. | Implemented + verified |
| D-2 | Traffic-source donut was a fixed horizontal row; labels pushed past the card on phones. | Medium | Donut stacks vertically below `sm`; legend takes full width and truncates long labels. | Implemented + verified |
| D-3 | Recent leads / bookings rows used `flex items-center justify-between`, crushing long emails. | Medium | Rows stack below `sm`, email truncates, date sits on its own line. | Implemented + verified |
| D-4 | Card padding was `p-6` everywhere, wasting ~24 % of a 320 px screen. | Low | `p-4 sm:p-6` on dashboard cards. | Implemented + verified |

### 2.4 Leads

| # | Defect | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| L-1 | Search input was fixed at `w-64`; with the export button the toolbar was wider than a phone. | High | Toolbar stacks below `sm`; input becomes `w-full sm:w-64`. | Implemented + verified |
| L-2 | Contacts table required 640 px and forced sideways scrolling on every phone. | High | Phones get a card list (`sm:hidden`) with the same fields; the table is `hidden sm:block`. Data source and permissions unchanged. | Implemented + verified |

### 2.5 Analytics

| # | Defect | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| A-1 | Realtime "x seconds ago" was rendered on the server and recomputed in the browser, producing a React hydration mismatch (console error) on every visit to `/app/analytics`. | Medium | Server renders a fixed UTC clock label; relative time is used only after mount. | Implemented + verified (full E2E run showed the warning before the fix; re-run after) |
| A-2 | Admin traffic tables used `overflow-hidden`, which clipped the right-hand columns instead of letting the card scroll. | High (data unreadable) | `overflow-x-auto` on the three table cards in `site-traffic-panel.tsx` and the signups table in `funnel-panel.tsx`. | Implemented, verified by the overflow audit below |

### 2.6 Auth

| # | Defect | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| AU-1 | Email field had no `autoComplete`/`inputMode`; password field had no password-manager hints. | Medium | `autoComplete="email"` + `inputMode="email"`; password uses `current-password` or `new-password` by mode. | Implemented + verified (`auth.spec.ts` still passes) |
| AU-2 | Login/register inputs inherited the 44 px mobile rule; confirmed visually. | — | Covered by G-1. | Implemented + verified |

### 2.7 Public creator pages (`/u/*`)

These are the pages a customer actually buys on, so they were audited next.

| # | Defect | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| C-1 | Social icon links were 40 × 40 px and icon-only with no accessible name. | High | 44 × 44 px, `aria-label` per network, icons `aria-hidden`; the row wraps on narrow screens instead of squeezing six 44 px targets into 288 px. | Implemented + verified |
| C-2 | Buy form and email-capture inputs used raw utility classes, so they missed the global 44 px / 16 px mobile rule and triggered iOS zoom. | High | Switched to `.input`, added `autoComplete`, `inputMode`, and explicit `aria-label` where the placeholder was the only label. | Implemented + verified |
| C-3 | Buy / Pay / Subscribe buttons were ~40 px tall. | Medium | `min-h-11`. | Implemented + verified |
| C-4 | Hero used `min-h-screen`, which is taller than the visible viewport on mobile Safari. | Low | `min-h-dvh` on the bio view, booking flow, receipt and public course page. | Implemented + verified |
| C-5 | Avatar `<img>` had no intrinsic dimensions, causing layout shift while it loaded. | Medium | `width`/`height` + `decoding="async"`. | Implemented + verified |
| C-6 | Booking date and time-slot buttons were 34–36 px tall. | High | `min-h-11` on both grids; cards use `p-4 sm:p-5`. | Implemented + verified |
| C-7 | Booking page printed every price as `$… USD/GBP`, so a GBP service showed a dollar sign. | High (wrong money shown) | Uses `formatPrice(amount, currency)` — the same helper as checkout and receipts. No price value changed. | Implemented + verified |
| C-8 | Course enrolment inputs were fixed at `w-52` / `w-40`, overflowing the flex row on phones. | High | Full width below `sm`, fixed widths from `sm` up; `Buy now` / `Enroll free` also full width on phones. | Implemented + verified |
| C-9 | Receipt rows put a long order id and email in a `justify-between` row with no wrapping, pushing past a 320 px screen. | Medium | `min-w-0`, `break-all`, right-aligned values; card padding `p-4 sm:p-6`. | Implemented + verified |
| C-10 | Lighthouse mobile scored the creator page **95** for accessibility: 12 px `text-navy-500` subtitles measured 4.08–4.36:1 and the `text-navy-400` footer 2.73:1, against the 4.5:1 minimum. The booking page added a 4.22:1 description and date labels dimmed with `opacity-70` at 3.16:1. | Medium (WCAG 1.4.3) | Small text moved to `navy-600`; `opacity-70` removed from the date label so it inherits `navy-600` / brand. Lighthouse accessibility is now 100 on `/`, `/u/democreator` and the booking flow. | Implemented + verified locally |

### 2.8 Dashboard editors (store, email, courses, bio, booking)

The list pages fitted, but every editor behind them keeps a fixed-width row or an
icon-only button. These were opened at **320 px** and measured, not eyeballed.

None of these editors is a modal: the product form, course builder and link editor
are inline cards that expand in place. The mobile drawer is the only dialog in the
app, and it is already focus-trapped with Escape-to-close (§2.2).

| # | Defect | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| E-1 | Store product and order amounts were printed as `$…` regardless of the row's currency, so an INR product showed dollars. | High (wrong money shown) | `formatPrice(cents, currency)` for both tables; the price field label uses the product's actual currency instead of a hardcoded "USD"; the create request now sends the currency it displays. | Implemented + verified |
| E-2 | Store row actions (edit pencil, Live/Hidden toggle, delete) were 16–20 px targets. | High | 44 × 44 px below `sm`; `ConfirmAction` now enforces 44 px for its trigger and its confirm/cancel buttons everywhere it is used. | Implemented + verified |
| E-3 | Bio editor's action row (`Preview`, `Open`, `QR`, `Save`) and block header (`up`, `down`, `Active`, `delete`) did not wrap; four icon buttons per block were 16 px. | High | Both rows wrap; every block control is 44 × 44 px below `sm`; move/delete icons are `aria-hidden` with the button carrying the label. | Implemented + verified |
| E-4 | Email campaign subject used `truncate` on a wrapper that also held the status badge, so the word "draft"/"sent" was clipped at 320 px. | Medium | Subject truncates inside its own span; the badge is `shrink-0` and always visible. The new 320 px test failed on exactly this before the fix. | Implemented + verified |
| E-5 | Email tab bar and "Compose" header were single non-wrapping rows. | Medium | `flex-wrap`; the list form stacks below `sm`. | Implemented + verified |
| E-6 | Course builder header actions, section header and "add section" row overflowed at 320 px; lesson edit/delete and close controls were 14–16 px. | High | Header and section rows wrap; add-section stacks on phones; controls are 44 px below `sm`. | Implemented + verified |
| E-7 | Course list and booking manager printed `$` for every course/service regardless of its currency. | High (wrong money shown) | `formatPrice` with the row's own currency. | Implemented + verified |
| E-8 | Bio page list displayed a stale brand domain (`creatoros.app/u/…`) instead of the configured public host. | Medium | Uses `SITE_URL` from `src/lib/constants.ts`. | Implemented + verified |
| E-9 | Booking attendee name could push the status pill off-screen; long emails had no wrap point. | Low | `min-w-0 truncate` on the name, `break-words` on the email. | Implemented + verified |
| E-10 | Two-column layouts written as `grid gap-6 lg:grid-cols-…` had **no base column definition**. Below `lg` the implicit `auto` track sizes to the widest child's min-content, so a long list name or email address pushed a card to 506 px on a 320 px screen. It only appeared once real data was in the DB — with empty seed data the same page measured 320 px. | High (data-dependent overflow) | `grid-cols-1` added to every responsive grid in `src/` (27 files). The explicit base track caps the column at the container width; `minmax(0,1fr)` in the `lg:` track list does the same above the breakpoint. | Implemented + verified |
| E-11 | Remaining interactive chips were below 44 px at 320 px: analytics range tabs and chart metric toggles (26 px), booking weekday toggles (28 px), email tabs (36 px), and the icon-only "Delete campaign" button (40 px wide). | Medium | `min-h-11` (+ `min-w-11` where icon-only) below `sm`, reset above it. A 320 px diagnostic listed exactly these before the fix; the sweep added afterwards passes. | Implemented + verified |
| E-12 | The admin feature-flag switch was a 44 × 24 px button whose hit area relied on a `::before` overlay; the painted control and the measurable box disagreed. | Low | The button is now a transparent 44 × 44 px hit area (24 × 44 on desktop) with the 44 × 24 track drawn inside it. | Implemented + verified |
| E-13 | The course certificate printed date, credential ID and recipient email in one non-wrapping three-column row inside `p-10`; a UUID credential and an email cannot fit 240 px of content. | Medium | Padding drops to 20 px on phones, the footer becomes a column and stacks at `sm`, and the ID/email use `break-all`. | Implemented, not covered by E2E (needs a completed enrolment) |

### 2.10 Form behaviour (community, coach, templates, admin, checkout)

Layout and touch targets were already covered. This pass checked what happens when a
request fails, when a button is pressed twice, and whether a screen reader is told.

| # | Defect | Severity | Fix | Status |
| --- | --- | --- | --- | --- |
| F-1 | **Bio checkout could be submitted twice after Cashfree handed off.** `finally` read the `handedOff` state variable captured by the render closure, which was still `false` at that point, so `setBusy(false)` ran even after the SDK had opened the hosted page. The comment said the button stayed locked; it did not. A second click could create a duplicate live order. | High (duplicate charge risk) | A local `handed` flag is set before every successful return and read in `finally`; the state is gone. Submit/cancel are disabled while the request is in flight. | Implemented — not E2E-covered (needs the live Cashfree SDK) |
| F-2 | **Course checkout had the same re-enable-after-handoff bug**, and no re-entry guard at all, so a double click before React re-rendered could start two checkouts. | High (duplicate order risk) | `useRef` in-flight guard plus the `handed` flag; fields and button stay disabled through handoff. | Implemented — not E2E-covered |
| F-3 | Community post and comment failures were silent: the draft stayed, but nothing told the member what went wrong. Pressing Enter called `comment()` without checking `busy`, so two quick Enters posted twice. Delete had no confirmation and deleted on a single mis-tap. | Medium | Per-action `role="alert"` errors that state the draft was kept, a `busy` guard on the Enter path, IME composition respected, and `ConfirmAction` for delete. | Implemented + verified |
| F-4 | Create-community inputs had no accessible name (placeholder only), the error was a plain span, and the submit button was disabled for an empty name with no explanation. | Medium (WCAG 3.3.1/3.3.2) | `aria-label` on both fields, `required` on the name, `aria-invalid`, `role="alert"` error, `aria-busy`, `autoComplete="off"`. | Implemented + verified |
| F-5 | Admin feature flags updated optimistically, then `return`ed silently on any failure. The switch stayed in the new position while the server still had the old value — the UI lied about a global kill switch. Rapid clicks could also race. | High (admin sees wrong platform state) | Previous state captured, rolled back on non-2xx/`ok:false`/network error, `role="alert"` message, an in-flight ref and disabled switches. | Implemented + verified |
| F-6 | Ticket status select had no accessible name; changing a ticket from `open` to `pending` removed it from the panel even though the panel lists `open` **and** `pending`; failures were silent. | Medium | Per-ticket `aria-label`, optimistic status with rollback, `role="alert"`, in-flight lock; only `resolved`/`closed` leave the list. | Implemented + verified |
| F-7 | Organization plan select had no accessible name; on failure the select kept showing the unsaved plan because the state never changed. | Medium | `aria-label={`Plan for ${name}`}`, optimistic update + rollback, alert, disabled while saving. | Implemented + verified |
| F-8 | Audit-log filter swallowed errors (old rows stayed, no message) and an unhandled rejection could escape on a network failure. | Low | `role="alert"`, `aria-busy`, non-2xx handling, guarded `json()`. | Implemented + verified |
| F-9 | Template apply error was not announced. Coach "Analyze" had no re-entry ref, so a fast double click could spend two metered AI credits and two paid provider calls. | Low–Medium (cost) | `role="alert"` on the template error; `useRef` in-flight guard around the coach request. | Implemented + verified |
| F-10 | Public booking, course enrolment and email capture lacked `autoComplete`/`inputMode` hints, left fields editable while submitting, and announced errors visually only. | Low | Added `autoComplete`, `inputMode`, `disabled` while busy, `aria-busy` and `role="alert"`; booking already had `type="email"` + `inputMode`. | Implemented + verified |
| F-11 | Coach has no text input; its loading, 402 quota, 503/unavailable and network paths were checked and were already correct. | — | No change beyond the double-spend guard (F-9). | Verified |

No numeric-keyboard fields exist in this scope that lacked `inputMode`; email and phone
fields already used `type="email"` / `type="tel"`. No form in this scope is a modal, so
focus trapping is unchanged.

### 2.11 PWA

| # | Item | Result | Status |
| --- | --- | --- | --- |
| P-1 | Manifest existed but had no `id` or `lang`; only one 512 px icon. | Added `id: "/"`, `lang: "en"`. The 180 px `apple-icon.png` entry was **not** added to the manifest because Next serves it at a hashed static path, not `/apple-icon.png`; a manifest entry pointing at a non-existent URL is worse than none. | Implemented + verified |
| P-2 | Service worker / offline fallback | Implemented as an **offline-only** worker (`public/sw.js`). It caches exactly two static resources — `/offline` and `/icon.png` — and nothing else. Navigations are network-first; only a genuine network failure falls back to the static `/offline` page (`noindex`). It never caches `/app/*`, `/api/*`, balances, dashboard state or any response containing user data, so a stale or shared device cannot replay another session. Registered in production, and in development only when `NEXT_PUBLIC_SW=1` (the E2E server sets it). `/sw.js` is served as `application/javascript` with `no-store` and `Service-Worker-Allowed: /`. | Implemented + verified (`e2e/pwa.spec.ts`) |

---

## 3. Test evidence

### 3.1 Automated responsive suite — `e2e/responsive.spec.ts`

23 tests, all passing.

- 9 viewports: 320, 360, 375, 393, 430, 768, 1024, 1366, 1920 (9 public-route tests, one per viewport).
- Public routes: `/`, `/pricing`, `/auth/login`, `/auth/register`, `/etsy-fee-calculator`, `/blog`.
- 6 phone/tablet viewports (320–768 px) against the public creator pages: `/u/democreator`, `/u/democreator/book/strategy-call`, `/u/democreator/courses/e2e-course`.
- Signed-in routes at **390 px and 320 px**: `/app`, `/app/bio`, `/app/templates`, `/app/community`, `/app/store`, `/app/courses`, `/app/learn`, `/app/leads`, `/app/email`, `/app/booking`, `/app/analytics`, `/app/coach`, `/app/billing`, `/app/settings`, `/app/admin`.
- Editor pass at 320 px: opens the email tabs and new-template form, the store product form, the booking service form, the bio editor and the course builder, and re-checks overflow after each interaction.
- Touch-target pass: every visible `button` and button-styled link inside `<main>` must be at least 44 × 44 px, on the store, in the bio editor, **and on every one of the 15 dashboard routes** at 320 px. Inline text links are exempt.
- Assertions:
  - no element extends past the viewport unless a **scrolling** ancestor (`overflow-x: auto|scroll`) makes it reachable by swiping that card;
  - content clipped by a `hidden`/`clip` ancestor is reported as a failure, unless it carries no text and is `aria-hidden` (decorative glow blobs);
  - the bottom tab bar exists, its targets are ≥ 44 px, and it routes to a real page;
  - the dashboard drawer traps focus and returns it to the trigger;
  - `/app/analytics` renders with no hydration or console error;
  - the certificate at 320 px: the test completes the whole course (enrol, both lessons, quiz), opens the certificate, and asserts the credential UUID and email wrap inside their columns instead of being clipped.

Two naive signals were deliberately rejected after they produced false results:

- **`documentElement.scrollWidth`** — Chrome counts the contents of nested horizontal scrollers, so a wide table inside a legitimate `overflow-x-auto` card inflates it (566 px on `/app/admin` while `body` was exactly 390 px) even though the page is fine.
- **`window.scrollX` after `window.scrollTo(9999, 0)`** — `overflow-x: clip` on the root still permits *programmatic* scrolling, so it reported 176 px of sideways travel on a page a touch user cannot pan.

`overflow-x: clip` also had to move from `body` to `html`: browsers do not propagate `clip` from `body` to the viewport, so the page could be panned into blank space. It is now on both, and the sticky marketing header still measures `top: 0` after scrolling.

### 3.2 Other suites run

| Suite | Result |
| --- | --- |
| `npm run typecheck` | clean |
| `npm run lint` | 0 errors, 6 pre-existing warnings in `marketing/publisher/*` and `src/lib/auth/totp.ts` |
| `npm test` (Vitest) | 513 passed (53 files) |
| `npm run build` | success |
| Full Playwright suite (`PORT=3100`) | **81 passed** (76 previous + 2 PWA + 2 device-profile + 1 certificate), including all 23 responsive tests |

One test defect was fixed along the way: `marketing.spec.ts` asserted the canonical URL against a hardcoded `localhost:3000`, so it failed whenever the suite ran on another port. It now compares against the page's own origin.

A second fixture drift was fixed: `e2e/start-server.mjs` allow-lists `demo@creatoros.dev` as a platform admin so `/app/admin` is exercised, but `dashboard.spec.ts` still expected the "Platform admin only" gate. It now expects the admin page heading.

One responsive run failed with `net::ERR_NETWORK_IO_SUSPENDED` on the 15-route dashboard test — the machine slept mid-suite. Re-running that single test passed in 8.4 s; it is not a code defect.

### 3.3 Lighthouse mobile — 4 Nov 2026

Lighthouse 12, `--form-factor=mobile`, simulated throttling, headless Playwright Chromium 1243
(`CHROME_PATH`), run from the owner's machine against the live origin.

**Production, current build `UKXI4Bf3DYbCYPq0A7COl` (`c45983b`, deployed 4 Nov 18:28 UTC):**

Six mobile runs were taken on the owner's machine — three on `/` and three on the creator page, the first
three before the PWA deploy and the last three after. The JS payload was identical in every run
(225 KiB / 15 scripts on `/`, 170 KiB / 12 on the creator page).

| URL | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | **41–57** | 100 | 100 | 100 | 2.8–3.3 s | 5.8–6.3 s | 470–1,370 ms | 0 |
| `/u/democreator` | **62–80** | 100 | 100 | 100 | 2.1–2.2 s | 4.3–5.4 s | 120–630 ms | 0 |

The spread is machine load, not a code change: transfer weight and request count did not move, while TBT
did by up to 3× between runs. The CI job on a clean runner is the authoritative number; these are
indicative. Accessibility, best practices and SEO were 100 in all six runs, and the creator page's
95 → 100 confirms the C-10 contrast fix is live.

The homepage remains the weak page on mobile. Measured causes: `server-response-time` 0.34–1.09 s under
the mobile profile (direct `curl` shows connect+TLS of 0.16–0.70 s and about 0.3–0.5 s of origin response,
so most of it is distance to the origin, not rendering), plus two JS chunks carrying framer-motion for the
hero and brand animations. Remaining opportunities: 52 KiB unused JavaScript and 24 KiB legacy JavaScript.
Reducing this means either cutting motion from the hero or moving the origin closer — product/design
decisions this batch does not make. Logged as a finding, not silently fixed.

A single run against the 31 Oct build had recorded 75 for `/`. Given the 41–57 spread above, a single-run
difference cannot be read as a regression; today's range is the honest figure.

**Accessibility-only checks from the fixes, on a local dev server** (dev builds are unminified, so their
performance scores are not comparable):

| URL | Accessibility before | Accessibility after |
| --- | --- | --- |
| `/` | 100 (prod) | 100 |
| `/u/democreator` | 95 (prod) | **100** |
| `/u/democreator/book/strategy-call` | 95 (local, mid-fix) | **100** |

### 3.4 Device profiles — `e2e/device-iphone.spec.ts`, `e2e/device-android.spec.ts`

Two tests, both passing, 48.8 s combined. These run Playwright **device descriptors**, not just a width:

- **iPhone 13 on WebKit** — the engine iOS uses (iOS cannot run Chromium).
- **Pixel 5 on Chromium** — touch, mobile user agent, DPR 2.75.

Each run checks the six public routes and the three public creator routes for layout overflow, checks
44 × 44 px targets on the public routes, and re-checks that a rejected consent banner stays dismissed after
a reload. `e2e/mobile-helpers.ts` holds the shared assertions so the two engines cannot drift.

What this is and is not:

- It is **emulation, not physical hardware**. No real iPhone or Android device was tested.
- Playwright's WebKit build on Windows reports `navigator.maxTouchPoints` as 0 even under a touch
  descriptor, and on `about:blank` it reports the host window size rather than the emulated viewport. The
  WebKit run therefore asserts the iPhone user agent, a 390 px viewport and DPR ≥ 2 *after* a real document
  loads, and tap behaviour is covered by the Pixel 5 run. Claiming touch coverage on WebKit would be false.
- `browserName` forces a new worker, so each engine lives in its own file; it cannot be set inside
  `test.describe`.

### 3.5 Form-behaviour regression tests — `e2e/forms.spec.ts`

4 tests, all passing:

1. A rejected community create shows the server message, keeps the typed name, and succeeds after the failure clears.
2. A rejected post shows the error and keeps the draft text.
3. A rejected feature-flag change rolls the switch back to its original `aria-checked` value and shows the error.
4. A ticket set to `pending` stays in the admin panel; setting it to `resolved` removes it.

Two test-only issues were fixed while getting these green:

- `getByRole("alert")` also matched Next's route announcer, so the assertions now filter by the error text.
- `dismissConsent()` checked `isVisible()` immediately after login, before the banner had hydrated, and navigated away before the async consent POST had written localStorage. The banner then reappeared and intercepted the next click at 320 px. It now waits for the banner, clicks reject, waits for it to hide, and waits for `creatoros_consent_v1` before continuing. This was a flaky test helper, not a product defect.

---

## 4. Modules audited so far

| Module | Route(s) | Mobile state |
| --- | --- | --- |
| Marketing site + header/footer | `/`, `/pricing`, feature pages, `/blog` | Audited, no overflow at 9 widths |
| Auth | `/auth/login`, `/auth/register` | Audited, touch targets + autocomplete fixed |
| Dashboard | `/app` | Audited, fixed |
| Leads | `/app/leads` | Audited, fixed (cards on phone) |
| Analytics | `/app/analytics` | Audited — header/chart fit, hydration error fixed, range/metric chips 44 px on touch |
| Admin | `/app/admin` | Audited — tables scroll inside cards; flag switch is a real 44 × 44 target; flag/plan/ticket failures roll back with an announced error |
| Billing | `/app/billing` | Fits at 320 px; plans stack |
| Settings | `/app/settings` | Fits at 320 px; 2FA buttons no longer rely on custom 38 px styling |
| Store | `/app/store` | Audited — currency display, 44 px row actions, product form at 320 px |
| Courses | `/app/courses`, `/app/courses/[id]`, `/app/learn`, certificate | Builder audited at 320 px; list currency fixed; certificate stacks and is E2E-covered at 320 px |
| Email | `/app/email` | Tabs + all three create forms audited at 320 px; clipped status badge fixed |
| Booking | `/app/booking` | Service form audited at 320 px; currency + long-name wrapping fixed |
| Bio editor | `/app/bio/[pageId]` | Action rows wrap; every block control is 44 px |
| Community | `/app/community` | Route fits; post actions raised to 44 px, long post text wraps; failures keep the draft and announce |
| Templates | `/app/templates` | Route fits; cards use full-width primary actions; apply failure is announced |
| Coach | `/app/coach` | Route fits; single primary action, double-click cannot spend two AI credits |
| Public creator pages | `/u/[username]`, `/u/[username]/[slug]`, store, course, booking | **Audited** — see §2.7; no overflow at 320–768 px |
| Admin sub-panels | orgs, orders, flags, tickets, audit | Tables scroll inside cards; `ConfirmAction` is 44 px; flag switch is 44 × 44 |

---

## 5. Not done, and why

- **No offline cache of app data.** The service worker caches only the static `/offline` page and `/icon.png`; authenticated pages, API responses and balances are never stored (§2.11).
- **No visual restyle.** Colours, typography, spacing scale and component shapes were left as they were; only layout, sizing and interaction behaviour changed.
- **No desktop redesign.** Every change is either mobile-only (`sm:` prefix) or a container that keeps the previous appearance at desktop widths.
- **No native app shell.** The PWA manifest allows install; nothing else pretends to be native.
- **Mobile performance on `/` is not fixed.** Across six runs it scored 41–57 with LCP 5.8–6.3 s under simulated mobile throttling. The measured causes are origin latency (TTFB 0.34–1.09 s) and the hero's framer-motion bundle. Both are design/hosting decisions, so they are recorded rather than changed here (§3.3).
- **No physical-device test.** The iPhone 13/WebKit and Pixel 5/Chromium descriptors are emulation, not hardware; Playwright's WebKit on Windows cannot report touch points (§3.4).

---

## 6. Next actions

1. ~~Deep-audit public creator pages (`/u/*`)~~ — done, §2.7.
2. ~~Deep-audit form behaviour in community, coach, templates and admin~~ — done, §2.10; two duplicate-charge paths fixed.
3. ~~Test modals/dialogs~~ — there are none; the editors are inline cards and the drawer is focus-trapped (§2.2).
4. ~~Extend the 44 px assertion to the remaining app routes~~ — done; all 15 dashboard routes at 320 px are asserted.
5. ~~Run Lighthouse mobile~~ — done, §3.3: post-deploy `/` 41–57/100/100/100, creator page 62–80/100/100/100. The spread is machine load; homepage performance is logged as a finding.
6. ~~Add device-profile and certificate coverage~~ — done, §3.4 and §3.1.
7. ~~Deploy~~ — `c45983b` live on 4 Nov 18:28 UTC as build `UKXI4Bf3DYbCYPq0A7COl` (deployment guide §10.7).
