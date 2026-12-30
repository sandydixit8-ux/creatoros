import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { getT } from "@/lib/i18n/server";
import { localizedMetadata } from "@/lib/i18n/seo";

export const metadata = localizedMetadata("en", "/linktree-alternative", {
  title: "Linktree Alternative for Creators — Sell, Book and Email in One Place",
  description:
    "Looking for a Linktree alternative? CreatorOS replaces your link-in-bio, store, courses, bookings, email and analytics with one all-in-one creator platform. Start free — no card required.",
  ogTitle: "Linktree Alternative for Creators — CreatorOS",
  ogDescription:
    "One link for your bio, products, courses and bookings — plus the analytics to see what converts. Start free.",
});

const COMPARISON = [
  { feature: "Link-in-bio page", key: "cmp.linkInBio", linktree: "Yes", creatoros: "Yes" },
  { feature: "Sell digital products", key: "cmp.sellDigital", linktree: "Limited", creatoros: "Included" },
  { feature: "Online courses", key: "cmp.courses", linktree: "No", creatoros: "Included" },
  { feature: "Bookings & calendar", key: "cmp.bookings", linktree: "No", creatoros: "Included" },
  { feature: "Email lists & campaigns", key: "cmp.email", linktree: "No", creatoros: "Included" },
  { feature: "Leads CRM", key: "cmp.leadsCrm", linktree: "No", creatoros: "Included" },
  { feature: "First-party analytics", key: "cmp.analytics", linktree: "Basic", creatoros: "Full" },
  { feature: "Community", key: "cmp.community", linktree: "No", creatoros: "Included" },
  { feature: "AI growth coach", key: "cmp.aiCoach", linktree: "No", creatoros: "Included" },
  { feature: "Free plan", key: "cmp.freePlan", linktree: "Yes", creatoros: "Yes" },
];

const REASONS = [
  "Stop paying for a link-in-bio tool, a store, a course platform, a scheduler and an email tool separately.",
  "One dashboard shows which content actually turns followers into leads and leads into customers.",
  "Your audience lives in your own list — not rented from an algorithm.",
  "Everything new creators need is free to start, with no card required.",
];

export default async function LinktreeAlternativePage() {
  const t = await getT();
  return (
    <div className="min-h-screen bg-night-950 text-ink">
      <SiteHeader nav={[]} />

      <main>
        <section className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -top-32 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[110px]" />
          </div>
          <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24">
            <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-ink-secondary">
              {t("link.eyebrow")}
            </p>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              {t("link.h1")}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-secondary">
              {t("link.sub")}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/auth/register" className="btn-primary px-7 py-3 text-base">
                {t("cta.startFree")} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3 text-base font-medium text-ink transition-colors hover:bg-white/10"
              >
                {t("cta.seePricing")}
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-night-900/60">
          <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
              {t("link.whyH")}
            </h2>
            <ul className="mx-auto mt-10 max-w-2xl space-y-4">
              {REASONS.map((r, i) => (
                <li key={r} className="flex gap-3 text-ink-secondary">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
                  <span>{t(`link.reason${i + 1}`)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-sm text-ink-secondary">
              Not ready to set up yet? Grab the free{" "}
              <Link
                href="/free-creator-checklist"
                className="font-medium text-brand-300 underline underline-offset-4 hover:text-brand-200"
              >
                Creator Bio Launch Checklist
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{t("link.cmpH")}</h2>
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-night-800/80 text-ink-secondary">
                  <tr>
                    <th className="px-5 py-4 font-semibold">{t("link.cmp1")}</th>
                    <th className="px-5 py-4 font-semibold">{t("link.cmp2")}</th>
                    <th className="px-5 py-4 font-semibold text-brand-300">{t("cmp.creatorosCol")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {COMPARISON.map((row) => (
                    <tr key={row.feature} className="bg-night-900/40">
                      <td className="px-5 py-4 text-ink">{t(row.key)}</td>
                      <td className="px-5 py-4 text-ink-muted">{t(`link.${row.linktree.toLowerCase()}`)}</td>
                      <td className="px-5 py-4 font-medium text-ink">{t(`link.${row.creatoros.toLowerCase()}`)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-night-900/60">
          <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("cta.finalStart")}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-secondary">
              {t("link.finalSub")}
            </p>
            <Link href="/auth/register" className="btn-primary mt-8 px-8 py-3 text-base">
              {t("cta.finalAction")} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
