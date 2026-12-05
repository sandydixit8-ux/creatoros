# CreatorOS — Traffic & Conversion Analysis

Date: 2026-12-05
Scope: CreatorOS only. Read-only analysis of production first-party data; no code or data changes were made to gather it.

## Data sources

| Question | Source |
| --- | --- |
| Did a person visit a marketing page? | `site_visits` (first-party beacon) |
| Did they sign up / activate / check out / pay? | `funnel_events` |
| Did a payment actually settle? | `payments`, `orders`, `subscriptions`, `webhook_events` |
| Accounts created | `users`, `organizations` |

Not queried: GA4 and Search Console (no credentials in this session), so this report cannot confirm organic search impressions or indexing status.

Caveat: `site_visits` does not store a user-agent, and bot classification happens at ingest via `isLikelyBot()`. The classification of the Nov 27–28 burst below is inferred from path, referrer, country and burst shape, not from a stored UA.

## Headline totals (`site_visits`, since 2026-10-19)

| Window | Pageviews | Visitors |
| --- | ---: | ---: |
| All time | 2,252 | 1,579 |
| Last 30 days | 656 | 489 |
| Last 7 days | 88 | 62 |
| Prior 7 days | 230 | 182 |
| Today (2026-12-05) | 6 | 5 |

The apparent 62% week-over-week drop is misleading. **198 of the 230 prior-7-day views are a two-day burst on Nov 27–28, and 173 of those were `/auth/login` views from India** (85 + 88), referred by `youtube.com` and direct. Excluding the burst, prior-7 was about 32 views versus 88 last week — traffic grew roughly 2.7x on a clean baseline.

## Measurement-integrity fix (this batch)

Implemented in the working tree:

- `src/lib/site/marketing-paths.ts` — one shared definition of non-marketing paths.
- `recordSiteVisit`, `/api/site-view`, the client beacon and UTM capture now exclude `/auth`, `/app`, `/account`, `/store`, `/u`, `/l` and `/api`.
- `siteTrafficSummary` applies the same exclusion to historical rows, so existing login noise disappears from the admin panel.
- Signup attribution falls back to the first-touch external referrer when no UTM survived, instead of always writing `direct`.

Effect on the same 30-day window:

| Metric | Before | After |
| --- | ---: | ---: |
| Pageviews | 656 | 370 |
| Visitors | 489 | 308 |
| 7-day pageviews | 88 | 59 |
| 7-day visitors | 62 | 53 |

The India share remains high after cleaning (313 of 370 views, 85%), so the geo mismatch is real and not an artefact of the login noise.

## Findings

### 1. 40% of measured traffic is the login page, and it is not customers

- `/auth/login`: 260 of 656 views (40%), 233 distinct visitors, 253/260 from India.
- The product has 10 users total. 233 unique login visitors in 30 days is bot, scanner or link-prefetch noise.
- Nov 27–28: 198 views, about 87% of them login. The shape is a burst, not a funnel.

The beacon is mounted in the root layout, so it also records `/auth/*`, `/app/*`, `/u/*` and similar product surfaces. These are not acquisition.

### 2. The audience is outside the product's market

Last 30 days by country:

| Country | Views | Visitors |
| --- | ---: | ---: |
| IN | 582 | 428 |
| US | 33 | 26 |
| ID | 11 | 10 |
| NG | 6 | 3 |
| TR | 6 | 6 |
| GB | 1 | 1 |

CreatorOS is positioned for US + UK. About 95% of measured traffic is outside that market, so even clean traffic is the wrong traffic.

### 3. Attribution loses the source at signup

- 573 of 656 views (87%) carry no UTM.
- All 5 recent signups are recorded as `source = "direct"`, while `site_visits` shows `youtube.com` and Instagram.
- Cause: `funnel_events.source` is derived only from `utm_source`. Organic referrers are never used as a fallback.

### 4. Revenue has never completed in production

All time: 9 signups → 4 activations → 6 checkout starts → **0 purchases**.

- `payments`: 0 rows.
- `orders`: 0 rows.
- `subscription_events`: 0 rows.
- `subscriptions`: 5 rows, all `pending`.
- `webhook_events`: 1 row total, a stale `customer.subscription.updated` from 2026-10-19 with a 2025 period end.

Last 30 days: 489 visitors → 5 signups (~1.0%); 23 register pageviews → 5 signups (~22%); 6 checkout starts → 0 paid. Three of the six checkouts are from the same organization, consistent with owner testing. The checkout → paid path has never been proven end to end.

### 5. Content exists but earns almost no traffic

- About 28 blog posts are present in the sitemap, US/UK-targeted, with no future dates.
- Only about 9 blog pageviews in 30 days across 4 posts.

That points to indexing, ranking or internal-linking issues, not a shortage of posts.

### 6. Mobile-first, uncached marketing pages

- 83% mobile (542 views) versus 17% desktop (114).
- Homepage returns `cache-control: private, no-cache, no-store`, so Cloudflare cannot cache it; every view reaches the origin. Measured TTFB was ~0.59s with a 149 KB HTML document.

## Prioritised optimisations

### P0 — Revenue path

1. Prove checkout end to end in a safe mode: provider keys, webhook URL and secret, `DODO_ENV`, and that a successful payment writes `payments`, `purchase_completed`, and an active subscription.
2. Add an explicit checkout-abandonment signal and recovery path.

### P0 — Measurement integrity (implemented in this batch)

3. Exclude non-marketing surfaces (`/auth`, `/app`, `/account`, `/store`, `/u`, `/l`, `/api`) from ingestion and from historical aggregates, so login noise cannot masquerade as demand.
4. Keep the existing ingest bot filter; document that UA-less bots remain a residual risk.
5. Fall back to the first-touch referrer host when UTM is absent, so organic YouTube/Google/Instagram signups stop being labelled `direct`.

### P1 — Conversion

6. Stop pointing social traffic at `/auth/login`; send it to `/` or a dedicated signup landing page.
7. Tighten the home → pricing → register path.

### P1 — SEO

8. Check Search Console indexing for the blog posts, resubmit the sitemap, and add internal links from the home page and blog index.

### P2 — Performance / UX

9. Audit mobile LCP and tap targets (83% of traffic is mobile).
10. Consider edge caching / ISR for static marketing pages instead of `no-store`.

### P2 — Security

11. Complete the pending Next.js security upgrade.
