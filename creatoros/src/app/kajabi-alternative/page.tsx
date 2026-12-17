import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { getT } from "@/lib/i18n/server";

export const metadata = {
  title: "Kajabi Alternative for Creators — Courses, Store & Email in One Place",
  description:
    "A simpler, more affordable Kajabi alternative. CreatorOS gives creators courses, a digital store, bookings, email, community and analytics in one workspace — free to start, no card required.",
  alternates: { canonical: "/kajabi-alternative" },
  openGraph: {
    title: "Kajabi Alternative for Creators — CreatorOS",
    description:
      "Courses, store, bookings, email and analytics in one platform. Start free and upgrade when you grow.",
    url: "/kajabi-alternative",
  },
};

const COMPARISON = [
  { feature: "Online courses", key: "cmp.courses", kajabi: "Yes", creatoros: "Yes" },
  { feature: "Digital product store", key: "cmp.digitalStore", kajabi: "Yes", creatoros: "Yes" },
  { feature: "Link-in-bio page", key: "cmp.linkInBio", kajabi: "Limited", creatoros: "Included" },
  { feature: "Bookings & calendar", key: "cmp.bookings", kajabi: "Add-on", creatoros: "Included" },
  { feature: "Email lists & campaigns", key: "cmp.email", kajabi: "Yes", creatoros: "Included" },
  { feature: "Leads CRM", key: "cmp.leadsCrm", kajabi: "Basic", creatoros: "Included" },
  { feature: "Community", key: "cmp.community", kajabi: "Add-on", creatoros: "Included" },
  { feature: "First-party analytics", key: "cmp.analytics", kajabi: "Yes", creatoros: "Full" },
  { feature: "AI growth coach", key: "cmp.aiCoach", kajabi: "No", creatoros: "Included" },
  { feature: "Free plan", key: "cmp.freePlan", kajabi: "No", creatoros: "Yes" },
];

const REASONS = [
  "Get started free — no card required — and only pay when your business grows.",
  "Run courses, a store, bookings, email and community without stacking subscriptions.",
  "Launch from a branded bio page that keeps every visit and lead on your side.",
  "One analytics view connects your content, leads and revenue.",
];

export default async function KajabiAlternativePage() {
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
              {t("kajabi.eyebrow")}
            </p>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              {t("kajabi.h1")}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-secondary">
              {t("kajabi.sub")}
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
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{t("kajabi.whyH")}</h2>
            <ul className="mx-auto mt-10 max-w-2xl space-y-4">
              {REASONS.map((r, i) => (
                <li key={r} className="flex gap-3 text-ink-secondary">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
                  <span>{t(`kajabi.reason${i + 1}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{t("kajabi.cmpH")}</h2>
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-night-800/80 text-ink-secondary">
                  <tr>
                    <th className="px-5 py-4 font-semibold">{t("link.cmp1")}</th>
                    <th className="px-5 py-4 font-semibold">{t("cmp.typicalCourse")}</th>
                    <th className="px-5 py-4 font-semibold text-brand-300">{t("cmp.creatorosCol")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {COMPARISON.map((row) => (
                    <tr key={row.feature} className="bg-night-900/40">
                      <td className="px-5 py-4 text-ink">{t(row.key)}</td>
                      <td className="px-5 py-4 text-ink-muted">{t(`link.${row.kajabi.toLowerCase()}`)}</td>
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
              {t("kajabi.finalSub")}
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
