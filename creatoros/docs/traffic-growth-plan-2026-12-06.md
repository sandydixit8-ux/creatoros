# CreatorOS — Traffic Growth Plan

Date: 2026-12-06
Scope: CreatorOS only. ToolPilot is a separate project and is not part of this plan.
Basis: `docs/creatoros-traffic-analysis-2026-12-05.md` (first-party data, cleaned of auth/app noise).

## Goal

Grow **qualified US/UK marketing sessions** first, then signups, then first real payment.
Pageviews from any country are not the goal; the product is sold in USD/GBP to US/UK creators.

Primary metric: filtered `site_visits` from US + GB, per week.
Secondary: register pageviews → signups → checkout starts → purchases (`funnel_events`).

## Starting point (measured, not estimated)

| Metric | Value |
| --- | ---: |
| Cleaned 30-day pageviews / visitors | 370 / 308 |
| Cleaned last-7-day pageviews / visitors | 59 / 53 |
| Share of traffic from India | 85% |
| Blog posts live | ~23–25 |
| Blog pageviews in 30 days | ~9 |
| Signups all time | 9 |
| Completed purchases all time | 0 |

Diagnosis: the bottleneck is **not content volume**. It is (1) wrong-market acquisition,
(2) weak indexing/authority, (3) an internal-link graph that left the blog orphaned.
Item 3 is fixed in code; items 1 and 2 need distribution and Search Console work.

## Shipped in code (this batch)

- `src/components/marketing/site-header.tsx` — `Blog` added to the primary nav (desktop + mobile).
- `src/app/page.tsx` — "Learn before you launch" section on the home page, three newest guides,
  plus a link to the full index. New posts get a home-page link automatically.
- `src/app/blog/[slug]/page.tsx` — "Related reading" block, same tag first, three links per post.
- `src/app/blog/page.tsx` + `src/app/blog/[slug]/page.tsx` — blog pages keep the primary nav
  instead of `nav={[]}`, so blog visitors are no longer dead-ended.
- `src/app/sitemap.ts` — already lists `/blog` and every post; no change needed.

Effect: every post now has inbound internal links (home, header, three sibling posts) and outbound
links to the product. That is the crawl + authority floor the blog was missing.

## Daily (15–20 minutes, same time every day)

1. **Search Console (5 min).** Open Performance + Pages. If a new URL was deployed, use
   URL Inspection → Request indexing. Watch for "Discovered – currently not indexed"; that is a
   site-quality signal, not a sitemap bug.
2. **One distribution action (10 min).** One of: a short video/clip that answers one question and
   points at the matching guide; a genuinely helpful Reddit/Quora/community answer where the guide
   is the direct answer; one Pinterest pin for a US/UK audience. One per day, quality over volume.
3. **Log the numbers (2 min).** Note yesterday's filtered sessions by country, signups and checkout
   starts from the admin traffic panel. A one-line daily log beats a monthly guess.

Do not send traffic to `/auth/login`. Point every campaign at `/` or the matching guide/landing page.

## Weekly (2–3 hours)

1. **Publish 1–2 guides** aimed at a specific US/UK query (see backlog below). Update `date` to the
   real publication date — never future-date. One post must be internally linked from at least one
   existing page in the same commit.
2. **Refresh one older post**: update screenshots/figures, add two internal links, bump nothing else.
3. **Three authority actions**: one directory/listing submission, one podcast or creator-newsletter
   pitch, one guest-post or collaboration outreach (`docs/COACH-OUTREACH.md` has a starting list).
4. **Funnel review**: register pageviews → signups → checkout starts. If signups rise but checkouts
   do not, the problem is the product page, not traffic.

## Monthly

- Search Console query report: pages with impressions but average position > 20 get a rewrite or a
  dedicated post. Queries with clicks get more internal links.
- Merge or delete thin posts that have never had an impression after 60 days. Do not keep content
  that exists only to inflate the post count.
- Re-check `site_visits` country split. If India remains > 50%, the acquisition channels are wrong,
  not the site.
- Re-run the checkout → payment path in a safe mode before spending on ads.

## Content backlog (hypotheses — validate in Search Console first)

Pick by US/UK commercial intent, not by guessed search volume:

1. Selling digital products on Pinterest (US-heavy, weak coverage today).
2. Stan Store vs a full creator platform (comparison intent, mirrors the Linktree post).
3. Gumroad fees UK 2026 — pair with `/etsy-fee-calculator` and the existing fee posts.
4. How to sell an ebook in the UK (VAT/delivery basics, no legal claims).
5. Creator tax basics US vs UK — **only** with a "not tax advice" disclaimer and cited official sources.

Each post: one primary query, one product CTA, three internal links in, three out.

## Guardrails

- No fabricated testimonials, reviews, user counts or revenue claims.
- No "PCI compliant", "GDPR certified" or similar claims without evidence.
- Pricing changes are proposals only.
- Analytics/GTM stays consent-gated; first-party beacon stays the source of truth.
- US/UK focus; do not buy or seed traffic from out-of-market sources.

## What still needs the owner

| Item | Why it blocks traffic work |
| --- | --- |
| Search Console access | Cannot see indexing, queries, or submit sitemap |
| Google Ads conversion labels (signup, purchase) | Cannot measure paid traffic quality |
| Safe checkout mode (`DODO_ENV`) | Paid traffic before this risks real money on an unproven path |
| Decision: content vs free tool next | Determines the next code batch |
