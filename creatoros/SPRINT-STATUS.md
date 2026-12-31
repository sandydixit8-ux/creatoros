# CreatorOS — Sprint Memory / Status

Last updated: 31 Dec 2026. Refer to this file in future sessions before touching the sprint.

## Source plans
- Original 5-Day Traffic Action Plan (verbatim): `creatoros/5-day-traffic-action-plan.md`
- Day 3–5 content, outreach drafts, funnel dashboard: `creatoros/5-day-sprint-content.md`
- Day 1–2 code deliverables: `creatoros/src/app/link-in-bio-for-coaches/page.tsx`, `creatoros/src/app/free-creator-checklist/page.tsx`, `creatoros/src/app/api/lead-magnet/route.ts`, `creatoros/public/downloads/creator-bio-launch-checklist.html`
- 14-day India+US publishing queue: `creatoros/14-day-india-us-launch-plan.md` + `creatoros/14-day-post-queue.csv`
- YouTube channel kit (copy-paste text): mentioned in chat; save to `creatoros/youtube-channel-kit.md` if requested
- Partner tracker: `creatoros/partner-outreach-tracker.csv`

## Deployed state (live usecreatoros.co)
- Commit: `9a96508` ("5-day traffic sprint..."), pushed to `github-new main`
- Production `BUILD_ID`: `2MxkCZ8jD07UMhL0TmL5a` (SEO audit fixes commit `4e2fbb0`; previous sprint build `dXvURy80tIq9V7SajN5Mi`)
- SEO audit fixes live: central `seoTitle`/`seoDescription` trimming (105/105 URLs ≤60-title/≤155-desc, 0 duplicate brand titles), localized `/es|fr/pricing` note, contextual internal links to `/link-in-bio-for-coaches` and `/free-creator-checklist`, homepage H1 whitespace
- Deploy method: **manual tar to VPS 130.210.7.48**, NOT auto-deploy from GitHub (`scp -O` + `sudo /home/ubuntu/deploy.sh /home/ubuntu/<archive>.tar.gz`, key `~/.ssh/oracle_vm`)
- Production DB: `/home/ubuntu/data/creatoros.db`; latest migration **27** (`lead_magnet_leads`); snapshot before deploy: `creatoros.db.snapshot-2026-12-30T06-57-24`
- Build MUST set `NEXT_PUBLIC_SITE_URL=https://usecreatoros.co`
- Chatzy support widget ("Sam from CreatorOS") consent-gated, CSP allows `cdn.chatzy.ai` + `api.chatzy.ai`, mic blocked
- Live checks passed: `/link-in-bio-for-coaches`, `/free-creator-checklist`, checklist download, sitemap, `POST /api/lead-magnet` with `consent=false` → 400
- Happy New Year 2027 email enqueued (31 Dec 2026): 15 jobs in `email_jobs` (template `happy_new_year_2027`, subject "Happy New Year 2027"), `next_attempt_at=2026-12-31T18:29:00.000Z` (23:59 IST); the per-minute cron `/api/cron/email` sends them at that time (Brevo)
- Site-wide "Happy New Year 2027" banner added (client-only, in root layout, dismissible via `×` persisted in localStorage; auto-hides after 2027-01-01): `src/components/layout/new-year-banner.tsx`

## Traffic baseline (19 Oct – 28 Dec 2026, consented visits only)
- 2,539 visits · 1,800 unique · 77.5% mobile · India 86.7%, US 7.5%
- Sources: Direct 57%, YouTube 32%, Facebook 3.2%, Instagram 1.6%; **92% untagged**
- YouTube referrals collapsed: 597 (Oct) → 217 (Nov) → 6 (Dec)
- Funnel: 13 signups · 5 activated · 7 checkout started · 5 paid-plan orgs · **0 active subscriptions** (6 pending + 1 canceled) → billing reconciliation needed
- YouTube channel `@creatoros-z7v`: 124 subscribers, 52 videos; top Short 10K views ("Link in bio vs store that takes payment"); many duplicate "How to Sell Digital Products Online" Shorts; bare About link with no UTM

## Guardrails (do not break)
- Only promote live CreatorOS modules; never invent features
- **No fake testimonials or statistics** — Day 1's testimonial item was replaced with the labelled `/u/democreator` sample page and free-plan facts
- **One CTA per page/post/email**
- Every published link must carry UTM params (`creatoros_attr` cookie, 90-day attribution)
- Consent required for lead capture and third-party tags; `EMAIL_PROVIDER=brevo` configured on production
- Do **not** send the 10 partner outreach messages without explicit approval and real recipient names
- Do **not** deploy to production without explicit approval

## Pending / next actions
1. Publish Day 3 content (article + 3 LinkedIn + 5 Shorts + carousel + newsletter) with exact UTM links from `5-day-sprint-content.md`
2. Update YouTube channel About + video descriptions + pinned comments with UTM links; stop duplicate Shorts; run "X vs Y" series
3. Fill in real names and get approval before sending the 10 partner messages; follow up in 4 days
4. Audit billing sync: 5 paid orgs vs 0 active subscriptions
5. Day 5 repeat funnel review after traffic arrives; pick one headline/CTA experiment
