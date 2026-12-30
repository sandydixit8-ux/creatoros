import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, Link2, Mail } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { seoDescription, seoTitle } from "@/lib/i18n/seo-trim";

export const metadata: Metadata = {
  title: seoTitle("Link in Bio for Coaches — Book Calls, Sell Courses & Capture Leads"),
  description: seoDescription(
    "A link in bio built for coaches: booking page, digital products, courses, lead capture and first-party analytics in one workspace. Free forever plan, no card required."
  ),
  alternates: { canonical: "/link-in-bio-for-coaches" },
  openGraph: {
    type: "website",
    url: "/link-in-bio-for-coaches",
    siteName: "CreatorOS",
    title: "Link in Bio for Coaches — CreatorOS",
    description:
      "One mobile-optimized bio page for your coaching calls, courses, digital products and email list. Start free, no card required.",
  },
};

const PAIN_POINTS = [
  {
    title: "Every link sends clients somewhere different",
    body: "Your calendar is in one app, your course in another, your payment link in a third. Coaches lose bookings in the tab switching.",
  },
  {
    title: "You don't know which content brings clients",
    body: "Likes and views don't tell you which post led to a booked call or a paid course. Scattered analytics leave you guessing.",
  },
  {
    title: "You rent your audience from the algorithm",
    body: "Without your own email list and consent-based lead capture, a reach drop takes your pipeline with it.",
  },
];

const FEATURES = [
  {
    icon: Link2,
    title: "One bio page, everything in place",
    body: "A mobile-optimized link-in-bio store with blocks, templates and a drag-and-drop editor for your links, products, courses, bookings and email capture.",
  },
  {
    icon: CalendarCheck,
    title: "Timezone-aware coaching bookings",
    body: "Let clients book strategy calls from your bio with availability that respects their timezone. Manage requests and booked slots in one place.",
  },
  {
    icon: Mail,
    title: "Own your leads and follow up",
    body: "Capture leads with consent, segment and export your audience list, and send newsletters with unsubscribe handling built in.",
  },
];

const FAQ = [
  {
    q: "Can a coach use CreatorOS for free?",
    a: "Yes. The free forever plan includes 1 bio page, 5 links, 10 contacts, 1 booking service, 5 products, 1 course, 1,000 views/month, 10 AI credits and 100 emails/month. No card required.",
  },
  {
    q: "Does the bio page support bookings and payments?",
    a: "Yes. Bookings & Calendar sends clients to timezone-aware availability, and Store & Payments uses secure checkout via Cashfree (including UPI and INR) with receipts for one-time sales.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes, a custom domain is available on paid plans (Creator and above), along with email automation.",
  },
  {
    q: "Do I own my audience data?",
    a: "Yes. Leads are captured with consent, analytics are first-party with no cross-site tracking, and your data can be exported anytime from your settings.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function LinkInBioForCoachesPage() {
  return (
    <div className="min-h-screen bg-night-950 text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader nav={[]} />

      <main>
        <section className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -top-32 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[110px]" />
          </div>
          <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24">
            <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-ink-secondary">
              Built for coaches, consultants & course creators
            </p>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              Link in Bio for Coaches
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-secondary">
              One mobile-optimized bio page for your calls, courses, digital products and email list — with the analytics to see what actually converts.
            </p>
            <div className="mt-9 flex justify-center">
              <Link href="/auth/register" className="btn-primary px-7 py-3 text-base">
                Start for Free <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-night-900/60">
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
              Stop stitching your coaching business together
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {PAIN_POINTS.map((p) => (
                <div key={p.title} className="rounded-2xl border border-white/10 bg-night-800/60 p-6">
                  <h3 className="font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
              Everything a coach needs, in one workspace
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {FEATURES.map((f) => (
                <div key={f.title} className="rounded-2xl border border-white/10 bg-night-800/60 p-6">
                  <f.icon className="h-6 w-6 text-brand-300" aria-hidden />
                  <h3 className="mt-4 font-semibold text-ink">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-night-900/60">
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
              What you can verify before signing up
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-night-800/60 p-6">
                <h3 className="font-semibold text-ink">See a live sample page</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Explore the sample creator page to see how links, products, courses and bookings come together in one bio.
                </p>
                <Link href="/u/democreator" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 hover:text-brand-200">
                  View sample creator page <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
              <div className="rounded-2xl border border-white/10 bg-night-800/60 p-6">
                <h3 className="font-semibold text-ink">Start free, no card required</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  9 live modules, a free forever plan, first-party analytics with no cross-site tracking, and data you can export anytime. The dashboard sample figures are illustrative demonstration data, not customer results.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-ink-secondary">
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden /> 1 bio page · 5 links · 1 booking service</li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden /> 5 products · 1 course · 10 contacts</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">FAQ</h2>
            <div className="mt-8 space-y-6">
              {FAQ.map((item) => (
                <div key={item.q}>
                  <h3 className="font-semibold text-ink">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.a}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-sm text-ink-secondary">
              Not ready to build yet? Get the free{" "}
              <Link href="/free-creator-checklist" className="font-medium text-brand-300 underline underline-offset-4 hover:text-brand-200">
                Creator Bio Launch Checklist
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="border-t border-white/10 bg-night-900/60">
          <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Your coaching business. One link. One workspace.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-secondary">
              Create. Grow. Sell. Automate. Start free — no card required.
            </p>
            <Link href="/auth/register" className="btn-primary mt-8 px-8 py-3 text-base">
              Start for Free <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
