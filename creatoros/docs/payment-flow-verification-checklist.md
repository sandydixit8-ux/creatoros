# Payment-Flow Verification Checklist (Safe Mode)

Status: draft for safe-mode verification only. No code, no database writes, no
production deploy. Execute only with explicit user authorization plus the
gateway credentials/URLs (they are not stored in this repo).

## Why this exists

Live DB shows the checkout→payment path unproven: `orders=0`, `payments=0`,
`subscriptions=5 pending` (5 pending subscriptions, 0 active/paid).
Traffic is already improving (GSC CTR/meta fixes deployed), but without this
proof a purchase will never land in `payments`, `purchase_completed`, or an
active subscription, so earnings stay $0 regardless of traffic.

## What "verified" means

A real, signature-verified provider webhook for one one-time product purchase
must leave all of the following true in the DB:

1. `orders` row for that checkout session has `status='paid'`.
2. A `payments` row exists for the order with `status='succeeded'`.
3. A funnel event `purchase_completed` exists for the tenant (and the
   `checkout_started` for that order/session, if visitor id was provided).
4. For a course purchase: an enrollment exists for the buyer email.
5. For a subscription: a `subscriptions` row with `status='active'`.
6. The webhook event is recorded in `webhook_events` as processed (idempotent).

And the negative checks: unsigned/invalid-signature webhook → 400/503, not a
silent success; redelivery of the same event → duplicate response, no second
order/subscription; checkout session expired without payment → order canceled.

## Pre-checks (config, read-only)

- Production env has at least one provider configured:
  - Stripe: `PAYMENT_PROVIDER=stripe` + `STRIPE_SECRET_KEY`
  - Cashfree: `PAYMENT_PROVIDER=cashfree` + `CASHFREE_CLIENT_ID` + `CASHFREE_SECRET_KEY`
  - Dodo: `PAYMENT_PROVIDER=dodo` + `DODO_PAYMENTS_API_KEY` + `DODO_PAYMENTS_WEBHOOK_KEY`
- `NODE_ENV=production` on the live app (so the mock/dev paths are not used).
- Webhook URL registered with the gateway (dashboard or API), matching the
  signature verification of the active provider:
  - Stripe: `https://usecreatoros.co/api/webhooks/stripe`
  - Cashfree: `https://usecreatoros.co/api/webhooks/stripe` (route accepts
    `x-webhook-signature`/`x-webhook-timestamp`)
  - Dodo: same route, `webhook-signature`/`webhook-id`/`webhook-timestamp`
- Baseline DB snapshot taken (see deploy docs). Baseline counts: contacts=4,
  orders=0, payments=0, subscriptions pending=5.

## One-time product flow (safe mode test)

1. Read a product via its public store API (no auth needed for product read).
2. POST `/api/store/checkout` with `{ email: "<test email>", product: "<id>" }`.
   Expected: order created with `status='pending'`, a
   `checkout_started` funnel event, and a checkout-session JSON (session id).
3. Confirm DB: `orders` row exists (status pending), `payments` row exists
   (status pending) only after the session id is attached.
4. Complete the real gateway checkout (test mode if available) for that session.
5. Wait for webhook (or trigger the gateway's test-event endpoint), then
   confirm:
   - `orders.status='paid'`
   - `payments.status='succeeded'`
   - funnel `purchase_completed` for the tenant
   - for courses: enrollment exists for the email.

## Subscription flow (safe mode test)

1. Sign in with a test account, POST `/api/billing/checkout` with a plan.
   Expected: provider checkout session JSON (redirect url or session id),
   `checkout_started` funnel event.
2. Authorize the mandate in the gateway (or use the gateway test event).
3. Confirm `subscriptions` row with `status='active'`, `plan`, `provider_id`,
   and funnel `purchase_completed` (kind subscription).

## Webhook verification (negative tests, same endpoint)

- POST to the webhook URL with no signature header:
  - unsigned validation ping (Cashfree dashboard) may return 200
    `{received: true, verified: false}` — expected by design
  - any other unsigned request: also 200 only if it is Cashfree-style ping;
    otherwise 400 `invalid_signature`
- Tampered payload with stale signature → 400, no DB change.
- Redeliver the same signed event twice → second returns
  `{received: true, duplicate: true}` and no duplicate order/subscription.

## SQL verification (after the test)

- Orders: `SELECT id,status,provider,provider_session_id FROM orders WHERE provider_session_id=?`
- Payments: `SELECT id,status,order_id,provider,provider_id FROM payments WHERE order_id=?`
- Funnel: `SELECT step,tenant_id FROM funnel_events WHERE step IN ('checkout_started','purchase_completed')`
- Subscriptions: `SELECT provider,provider_id,plan,status FROM subscriptions`
- Webhook events: `SELECT id,provider,type,status FROM webhook_events`

## Do NOT

- Do not write orders/payments/subscriptions directly to force rows.
- Do not use `prisma db push`, schema edits, or migrations for this check.
- Do not touch ToolPilot (separate repo, parked).
- Do not modify checkout UI, pricing, or DB schema.
- Do not send unsolicited real-user checkout attempts; use a test email and,
  if needed, a sandbox/test gateway mode only.

## After verification

Record results (date, provider, order id/session id, email used,
counts before/after) in `creatoros/docs/DEPLOY.md` release notes. Then the
first earning becomes possible; until then outreach/CTR work continues
independently.
