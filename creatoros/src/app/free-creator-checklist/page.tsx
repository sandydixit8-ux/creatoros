import type { Metadata } from "next";
import { Check } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { ChecklistForm } from "@/components/marketing/checklist-form";
import { seoDescription, seoTitle } from "@/lib/i18n/seo-trim";

export const metadata: Metadata = {
  title: seoTitle("Free Creator Bio Launch Checklist"),
  description: seoDescription(
    "Get a free, printable 30-minute checklist to set up your link-in-bio page, offers, lead capture and analytics. Built for coaches and digital creators."
  ),
  alternates: { canonical: "/free-creator-checklist" },
  openGraph: {
    type: "website",
    url: "/free-creator-checklist",
    siteName: "CreatorOS",
    title: "Free Creator Bio Launch Checklist — CreatorOS",
    description: "A practical 30-minute setup for your creator bio page, offers, email list and analytics.",
  },
};

const INCLUDED = [
  "Clarify one promise and one primary CTA for your bio",
  "Mobile-first bio page setup with links, products and bookings",
  "Digital product, course and booking checkout checks",
  "Consent-based lead capture and audience export",
  "Weekly first-party analytics review and AI coach plan",
];

export default function FreeCreatorChecklistPage() {
  return (
    <div className="min-h-screen bg-night-950 text-ink">
      <SiteHeader nav={[]} />
      <main>
        <section className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -top-32 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[110px]" />
          </div>
          <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24">
            <div className="text-center">
              <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-ink-secondary">
                Free printable resource
              </p>
              <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
                Creator Bio Launch Checklist
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-secondary">
                A practical 30-minute setup for coaches, course creators and digital-product sellers — no fluff, just the steps that make your bio page convertible.
              </p>
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-start">
              <div className="rounded-2xl border border-white/10 bg-night-800/60 p-7">
                <h2 className="text-lg font-semibold">What&apos;s inside</h2>
                <ul className="mt-5 space-y-3 text-sm text-ink-secondary">
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs text-ink-muted">
                  Delivered straight to your inbox, plus two short follow-up tips. Unsubscribe anytime.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-500/30 bg-night-800/60 p-7">
                <h2 className="mb-6 text-center text-lg font-semibold">Get the free checklist</h2>
                <ChecklistForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
