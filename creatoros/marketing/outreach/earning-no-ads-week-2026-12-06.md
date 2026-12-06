# CreatorOS — Earning plan (no ads, $0 budget)

Date: 2026-12-06
Scope: CreatorOS only (ToolPilot separate). US/UK market only.
Goal: first real paying customer, not vanity traffic.

## Reality (from first-party data)

- Cleaned 30-day marketing traffic: 370 pageviews / 308 visitors (US+GB is a small slice).
- 9 signups all time, 6 checkout starts, **0 completed purchases**, 0 orders/payments.
- Blog was orphaned (fixed and deployed 6 Dec) — indexing/links still need time.
- Measurement now excludes /auth,/app,/api noise; signup source falls back to referrer.

**Earning blocker (P0):** traffic cannot convert to revenue until checkout is proven end-to-end.
I did not touch payments. Before pushing any link hard, confirm in a safe mode that a real
payment writes `payments`, `purchase_completed`, and an active subscription (`DODO_ENV`, keys,
webhook URL/secret). Without this, "earning focus" leaks at the last step.

## What to do this week (free, 30-45 min/day)

Rule: help first, link second. No ads, no bought backlinks, no spam.

| Day | Action | Asset to point to | Expected outcome |
| --- | --- | --- | --- |
| Daily | 1 helpful reply where the question already exists (Reddit/X/FB/LinkedIn) | no link on first touch | profile visits, trust |
| Daily | 1 short-form clip/repost (TikTok/Reel/Short) with UTM link | matching landing page | US/UK sessions |
| 1x | Submit 1 free directory listing (real product, honest copy) | homepage | 1 backlink / referral |
| 1x | Add/publish your 2 drafted posts (`lib/blog.ts` has them uncommitted) | blog | indexable pages |
| 1x | DM only people who engaged with you (never cold pitch) | calculator or relevant guide | warm lead |

## Copy-paste replies (no link in first touch)

### A — Reddit r/smallbusiness (US): "where to sell digital downloads?"
Depends what you're optimising for:

- Fastest first sale with no audience: Etsy or Gumroad. You pay roughly ~12% for discovery.
- Cheapest per sale at low volume: a 5% platform + card processing.
- Cheapest at volume: a flat monthly plan once you're past ~ $2k/month.
- Want store + courses + bookings + email in one place: an all-in-one platform (free tiers exist).

The bit people miss is fixed fees. A $20 Etsy sale is about $2.35 all-in (~12%). A $5 download is
about $0.93 (~18%) because $0.45 doesn't shrink. Price at $15+ or bundle 3 files into one listing
and the percentage drops by about a third.

### B — Reddit r/EtsySellers / UK: "Etsy fees feel high"
On a £20 digital sale (UK): listing £0.16 + transaction 6.5% (£1.30) + processing 4%+£0.20 (£1.00)
+ regulatory 0.48% (£0.10) = about £2.56 (~12.8%) before ads. On a £5 product it's ~18% because the
fixed fees don't shrink.

Quick fixes without leaving: raise entry price to £15–£19, bundle 3 files into one listing (pay fixed
fees once), and check Offsite Ads eligibility. If most traffic is already from your own socials,
run your own store in parallel for 90 days before deciding.

### C — X reply (public fee complaint)
The 6.5% is only the transaction fee. Add 3% + $0.25 processing and $0.20 listing and a $20 sale
is ~12%. On a $5 download it's ~18% because fixed fees don't scale. Bundling + a $15+ entry price
fixes more than switching platforms.

### D — LinkedIn comment (creator economy post)
The ownership point compounds. On a marketplace every repeat customer pays the full fee again and
you can't email them before a launch. A $20 sale nets ~ $17.65 on Etsy vs ~ $19.12 on direct card
processing — small per order, but the email list is what changes the second launch, not the 10%.

### E — Facebook UK Etsy group (fee/payout post)
Check the fee breakdown per order, not the monthly total — Etsy bills listing/transaction/processing
separately. A £20 sale is ~£2.56 all-in; a £6 download is ~£1.02 (17%). Bundling 3 files into one
listing pays the fixed fees once.

## DM (only after they engage / reply)

Thanks for the reply — the small-price case surprises most people because the fixed fees don't shrink.

If you tell me your price point and country (US/UK), I'll run the exact fee maths for you. I also
built a free calculator (no account): https://usecreatoros.co/etsy-fee-calculator?utm_source=outreach&utm_medium=dm&utm_campaign=earning_noads_2026w50

Full disclosure: I built CreatorOS. If you ever want to sell the same file from your own link too,
happy to answer questions — no pressure either way.

## Backlinks (free, no-spam)

Good targets (relevant, real):
- Free product directories/listings where CreatorOS genuinely fits (submit once, honest description).
  Example found: We Are Founders directory (free queue, slow) — https://directory.wearefounders.uk/submit
- "Best link-in-bio / sell digital products" listicles — do NOT spam comments; pitch the editor only
  if you have a real angle (e.g. free Etsy fee calculator + UK pricing). Expect low response rate.
- Your own social profiles, YouTube channel/about, LinkedIn company page, GitHub repo description.
- Guest post / podcast pitch to US/UK creator-economy newsletters (value pitch, not "link me").

Avoid (waste/risk): bought links, link farms, irrelevant directories, comment spam, automated posting.

## UTM links (so you can see what earned)

- Reddit:    `https://usecreatoros.co/sell-digital-products?utm_source=reddit&utm_medium=comment&utm_campaign=noads_w50`
- X:         `https://usecreatoros.co/etsy-fee-calculator?utm_source=x&utm_medium=comment&utm_campaign=noads_w50`
- LinkedIn:  `https://usecreatoros.co/linktree-alternative?utm_source=linkedin&utm_medium=comment&utm_campaign=noads_w50`
- Instagram: `https://usecreatoros.co/etsy-fee-calculator?utm_source=instagram&utm_medium=bio&utm_campaign=noads_w50`
- Directory: `https://usecreatoros.co/?utm_source=directory&utm_medium=listing&utm_campaign=noads_w50`

Use links only when asked / after engagement (per the rules above).

## Tracking

Log every touch in `marketing/outreach/tracker-2026-12-06.csv` (ready-made).
Status values: `ready | posted | replied | no reply | skipped | planned`.

Weekly review (only numbers that matter):
- replies (target 2/10 touches)
- profile/link clicks (UTM sessions, US/GB)
- signups (funnel_events)
- checkout starts / purchases (must become >0 before "earning" is real)

## What I need from you (I cannot do these)

- Post/reply from your own accounts (I must not automate/post as you).
- Search Console access (to confirm indexing; biggest SEO lever).
- Confirm checkout works end-to-end in a safe mode before driving traffic.
- Tell me: publish your 2 drafted blog posts now? (they are still uncommitted in `src/lib/blog.ts`).
