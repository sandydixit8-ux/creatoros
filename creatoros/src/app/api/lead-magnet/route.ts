import { NextRequest } from "next/server";
import { z } from "zod";
import { ok, err, readJson, getClientIp } from "@/lib/http";
import { run, newId, nowIso } from "@/lib/db/db";
import { rateLimit, rateKey } from "@/lib/security/rate-limit";
import { enqueueEmail } from "@/lib/email/jobs";
import { buildUnsubscribeUrl } from "@/lib/email/mailer";
import { SITE_URL } from "@/lib/constants";

// Sentinel tenant for marketing-site leads. The existing unsubscribe route
// signs {scope, tenantId, email}, so using a fixed sentinel lets the shared
// email outbox honour unsubscribes without adding a separate suppression list.
export const MARKETING_TENANT = "__marketing__";

const schema = z.object({
  name: z.string().max(120).default(""),
  email: z.string().email().max(254),
  consent: z.literal(true),
  utm_source: z.string().max(80).default(""),
  utm_campaign: z.string().max(80).default(""),
});

const CHECKLIST_URL = `${SITE_URL}/downloads/creator-bio-launch-checklist.html`;

function footer(unsubscribeUrl: string): string {
  return `<p style="margin-top:28px;font-size:12px;color:#64748b">CreatorOS — Create. Grow. Sell. Automate.<br><a href="${unsubscribeUrl}" style="color:#64748b">Unsubscribe</a></p>`;
}

function wrap(title: string, body: string, unsubscribeUrl: string): string {
  return `<div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0f172a;line-height:1.6">
    <p style="font-weight:800;color:#7c3aed;margin:0 0 16px">Creator<span style="color:#0f172a">OS</span></p>
    <h1 style="font-size:22px;line-height:1.3">${title}</h1>
    ${body}
    ${footer(unsubscribeUrl)}
  </div>`;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = rateLimit(rateKey("lead_magnet", ip), 10);
  if (!rl.allowed) return err.rateLimited();

  const parsed = schema.safeParse(await readJson(req));
  if (!parsed.success) return err.validation(parsed.error.flatten().fieldErrors);
  const { name, email, utm_source, utm_campaign } = parsed.data;
  const normalizedEmail = email.toLowerCase().trim();
  const consentAt = nowIso();

  const result = run(
    "INSERT OR IGNORE INTO lead_magnet_leads (id, email, name, consent, consent_at, utm_source, utm_campaign, created_at) VALUES (?, ?, ?, 1, ?, ?, ?, ?)",
    newId("leadm"),
    normalizedEmail,
    name.trim(),
    consentAt,
    utm_source,
    utm_campaign,
    consentAt
  );

  if (result.changes > 0) {
    const unsubscribeUrl = buildUnsubscribeUrl(MARKETING_TENANT, normalizedEmail);
    const firstName = name.trim().split(/\s+/)[0] || "there";
    const common = { tenantId: MARKETING_TENANT, to: normalizedEmail, toName: name.trim(), kind: "marketing" as const };

    enqueueEmail({
      ...common,
      template: "lead_magnet_delivery",
      subject: "Your Creator Bio Launch Checklist",
      html: wrap(
        `Hi ${firstName}, here's your checklist`,
        `<p>A practical 30-minute setup for your bio page, offers, lead capture and analytics.</p>
         <p><a href="${CHECKLIST_URL}" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:600">Open / download the checklist</a></p>
         <p style="font-size:14px;color:#475569">You asked for this resource, so we've sent it directly — no account needed.</p>`,
        unsubscribeUrl
      ),
      idempotencyKey: `lead_magnet:1:${normalizedEmail}`,
    });

    enqueueEmail({
      ...common,
      template: "lead_magnet_quick_win",
      subject: "One quick win for your bio page",
      html: wrap(
        "Put your most valuable link first",
        `<p>Most creators bury their best offer under five unrelated links. Pick <strong>one</strong> primary action — book a call, buy a product, or join your list — and place it first on your bio page.</p>
         <p><a href="${SITE_URL}/link-in-bio-for-coaches" style="color:#7c3aed;font-weight:600">See a coach-friendly bio setup →</a></p>`,
        unsubscribeUrl
      ),
      idempotencyKey: `lead_magnet:2:${normalizedEmail}`,
      delayMs: 24 * 60 * 60 * 1000,
    });

    enqueueEmail({
      ...common,
      template: "lead_magnet_invite",
      subject: "Ready to build your creator workspace?",
      html: wrap(
        "Turn the checklist into a live page",
        `<p>CreatorOS gives you a bio page, digital store, courses, bookings, Leads CRM, email, first-party analytics, community and an AI Strategy Coach — in one workspace.</p>
         <p>The free forever plan needs no card.</p>
         <p><a href="${SITE_URL}/auth/register" style="display:inline-block;background:#7c3aed;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:600">Start for Free</a></p>`,
        unsubscribeUrl
      ),
      idempotencyKey: `lead_magnet:3:${normalizedEmail}`,
      delayMs: 72 * 60 * 60 * 1000,
    });
  }

  return ok({ message: "Checklist sent to your inbox." });
}
