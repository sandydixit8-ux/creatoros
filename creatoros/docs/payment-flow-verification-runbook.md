# Payment-Flow Verification Runbook (Safe Mode)

How to prove the checkout→payment path end to end using one test product
and a test email. Read-only checks only, plus one intentional test order.

Prerequisites (user must provide, not stored here):
- SSH access: key `~/oracle_vm`, user `ubuntu`, host `130.210.7.48`
- Gateway credentials for at least one provider (Stripe / Cashfree / Dodo)
- Live site `https://usecreatoros.co`

Baseline before starting (record these):
- contacts, orders, payments counts (orders=0, payments=0 today)

## 0. Check provider config on the VM (no secrets printed)

```bash
ssh -i ~/.ssh/oracle_vm ubuntu@130.210.7.48 \
  "grep -oE '^(PAYMENT_PROVIDER|CASHFREE_CLIENT_ID|DODO_PAYMENTS_API_KEY)=' /home/ubuntu/app/.env"
```

Pass = one of: `PAYMENT_PROVIDER=stripe` + `STRIPE_SECRET_KEY`, or
`PAYMENT_PROVIDER=cashfree` + `CASHFREE_CLIENT_ID`+`CASHFREE_SECRET_KEY`,
or `PAYMENT_PROVIDER=dodo` + `DODO_PAYMENTS_API_KEY`+`DODO_PAYMENTS_WEBHOOK_KEY`.

## 1. Get an active product id (read-only)

```bash
ssh -i ~/.ssh/oracle_vm ubuntu@130.210.7.48 "sudo python3 -c \"
import sqlite3
c=sqlite3.connect('file:/home/ubuntu/data/creatoros.db?mode=ro',uri=True)
print(c.execute('select id,name,price_cents,currency from products where active=1 limit 1').fetchall())
\""
```

If no row: the test needs a product; ask before creating one (creating a
product is a write).

## 2. Start the test checkout

```bash
curl -fsS -X POST https://usecreatoros.co/api/store/checkout \
  -H 'content-type: application/json' \
  -d '{"productId":"<productId>","email":"payment-test@example.com","name":"Payment Test"}'
```

Pass = JSON containing `orderId` and either `url` (Stripe/Dodo) or
`clientSessionId` (Cashfree). Note: this call creates
- 1 order (status `pending`)
- 1 contact (email `payment-test@example.com`) if new
- 1 `checkout_started` funnel event
- 1 payments row (status `pending`) once the session id is attached

## 3. Complete the payment at the gateway (test mode)

- Stripe: open `url`, complete a test-mode checkout with the test email.
- Dodo: open `url`, complete in test mode.
- Cashfree: open the SDK checkout with `clientSessionId` (sdkMode from the
  response; sandbox for test), authorize mandate.

## 4. Confirm the webhook was processed

Check VM logs or DB (`webhook_events`): the gateway event should appear
with status `processed`.

## 5. Verify DB rows (must all pass)

```bash
ssh -i ~/.ssh/oracle_vm ubuntu@130.210.7.48 "sudo python3 - <<'PY'
import sqlite3
c=sqlite3.connect('file:/home/ubuntu/data/creatoros.db?mode=ro',uri=True)
print('order:', c.execute(\"select id,status,provider,provider_session_id from orders where email='payment-test@example.com'\").fetchall())
print('payment:', c.execute(\"select id,status,order_id,provider,provider_id from payments where order_id in (select id from orders where email='payment-test@example.com')\").fetchall())
print('funnel:', c.execute(\"select step from funnel_events where step in ('checkout_started','purchase_completed') and tenant_id=(select tenant_id from orders where email='payment-test@example.com')\").fetchall())
print('webhook:', c.execute('select id,provider,type,status from webhook_events').fetchall())
PY"
```

Pass criteria:
- order: `status='paid'`
- payment: `status='succeeded'` with the order id
- funnel: `checkout_started` + `purchase_completed`
- webhook event: `processed`

## 6. Negative tests (no DB change expected)

a) Unsigned POST to `https://usecreatoros.co/api/webhooks/stripe`:
   - no signature header and not Cashfree ping → expect 400
   - Cashfree ping (no signature) → 200 `{received:true,verified:false}` (by design)
b) Redeliver the same signed webhook → second response
   `{received: true, duplicate: true}`, no duplicate order/payment.

## 7. Subscription variant (needs a signed-in test account)

1. Login, `POST /api/billing/checkout` with a paid plan → session JSON.
2. Authorize mandate in gateway (test mode).
3. Verify:
   - `select provider,provider_id,plan,status from subscriptions`
   - funnel `purchase_completed` with kind subscription.

## 8. Cleanup note

The test creates one contact (`payment-test@example.com`), one order
(status paid), one payment (succeeded), and one funnel pair. If you want
zero rows after the proof, ask before deleting (direct DB writes are not
allowed by policy).

## 9. Record the result

Append to `creatoros/docs/DEPLOY.md`: date, provider used, order id /
session id, test email, before/after counts.
