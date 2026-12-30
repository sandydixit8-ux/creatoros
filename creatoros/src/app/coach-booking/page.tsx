import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { getT } from "@/lib/i18n/server";
import { localizedMetadata } from "@/lib/i18n/seo";

export const metadata = localizedMetadata("en", "/coach-booking", {
  title: "Online Booking for Coaches",
  description:
    "Take paid bookings as a coach or consultant without juggling a scheduler and a payment link. CreatorOS shows your availability, takes payment at booking and sends reminders — free to start, no card required.",
  ogTitle: "Online Booking for Coaches & Consultants — CreatorOS",
  ogDescription: "Availability, paid bookings, reminders and your store — in one branded page.",
});

const FLOW = [
  { title: "Show real availability", body: "Publish your open slots and let clients pick a time in their own time zone." },
  { title: "Take payment at booking", body: "Clients pay the moment they book, so a slot is committed, not a maybe." },
  { title: "Send confirmations & reminders", body: "Confirmation and reminder emails go out automatically to cut no-shows." },
  { title: "Keep a record you can trust", body: "See who booked, what they paid and what is next — without a spreadsheet." },
];

const REASONS = [
  "Booking and payment happen in one step, so fewer clients drop off.",
  "Your bio, products and bookings live together — one journey, one brand.",
  "Paid up front plus reminders means far fewer no-shows.",
  "Turn one session into a package, a course or a recurring slot.",
];

export default async function CoachBookingPage() {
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
              {t("coach.eyebrow")}
            </p>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              {t("coach.h1")}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-secondary">
              {t("coach.sub")}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/auth/register" className="btn-primary px-7 py-3 text-base">
                Start for Free <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3 text-base font-medium text-ink transition-colors hover:bg-white/10"
              >
                See Pricing
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-night-900/60">
          <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{t("coach.flowH")}</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {FLOW.map((s, i) => (
                <div key={s.title} className="rounded-2xl border border-white/10 bg-night-900/40 p-6">
                  <h3 className="text-lg font-semibold">{t(`coach.flow${i + 1}t`)}</h3>
                  <p className="mt-2 text-ink-secondary">{t(`coach.flow${i + 1}d`)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{t("coach.whyH")}</h2>
            <ul className="mx-auto mt-10 max-w-2xl space-y-4">
              {REASONS.map((r, i) => (
                <li key={r} className="flex gap-3 text-ink-secondary">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
                  <span>{t(`coach.reason${i + 1}`)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-sm text-ink-secondary">
              Want the full setup for your bio, store and email? See{" "}
              <Link
                href="/link-in-bio-for-coaches"
                className="font-medium text-brand-300 underline underline-offset-4 hover:text-brand-200"
              >
                Link in Bio for Coaches
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="border-t border-white/10 bg-night-900/60">
          <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("coach.finalH")}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-secondary">
              {t("coach.finalSub")}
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
