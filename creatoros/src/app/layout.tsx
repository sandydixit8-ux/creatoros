import { Suspense } from "react";
import { headers } from "next/headers";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";
import { PLAN_META } from "@/lib/plans-meta";
import { SOCIALS } from "@/components/layout/socials";
import { ConsentBanner } from "@/components/consent/consent-banner";
import { SiteViewBeacon } from "@/components/site/site-view-beacon";
import { UtmCapture } from "@/components/site/utm-capture";
import { ThirdPartyTags } from "@/components/analytics/third-party-tags";
import { ChatzyWidget } from "@/components/chat/chatzy-widget";
import { ServiceWorkerRegistrar } from "@/components/pwa/service-worker-registrar";
import { LocaleHtmlSync } from "@/components/language/LocaleHtmlSync";
import { NewYearBanner } from "@/components/layout/new-year-banner";
import { isLocale } from "@/lib/i18n/locales";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "optional" });

const description =
  "CreatorOS is the all-in-one creator platform with link-in-bio, digital product store, bookings, courses, analytics, and an AI growth coach. Built for UK and US creators.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CreatorOS — All-in-One Creator Platform with AI Growth Coach",
    template: "%s | CreatorOS",
  },
  description,
  applicationName: "CreatorOS",
  keywords: [
    "CreatorOS",
    "creator platform",
    "creator economy",
    "creator monetization",
    "content creation",
    "creator analytics",
    "creator storefront",
    "link in bio",
    "digital products",
    "online business tools",
  ],
  authors: [{ name: "CreatorOS", url: SITE_URL }],
  creator: "CreatorOS",
  publisher: "CreatorOS",
  category: "business",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "CreatorOS",
    locale: "en_US",
    title: "CreatorOS — All-in-One Creator Platform with AI Growth Coach",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "CreatorOS — All-in-One Creator Platform with AI Growth Coach",
    description,
  },
  // Localized canonical/hreflang are set per page (see src/lib/i18n/seo.ts).
  // Keeping them here would emit a second, conflicting set of <link> tags.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#7C3AED",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "CreatorOS",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      description,
      // Ties the site and the YouTube channel to one entity for search engines.
      // The channel carries a video with 7,978 views; before this, nothing on
      // the site pointed at it in machine-readable form. Keep the list in
      // `SOCIALS` so the footer and the structured data cannot drift apart.
      sameAs: SOCIALS.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "CreatorOS",
      description,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "SoftwareApplication",
      name: "CreatorOS",
      url: SITE_URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description,
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "0",
        highPrice: "99",
        priceCurrency: "USD",
        offerCount: String(PLAN_META.length),
      },
    },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Set <html lang> on the server so localized pages are correct in the
  // initial HTML (proxy.ts sets x-cr-locale from the /es or /fr URL prefix).
  let htmlLang = "en";
  try {
    const headerLang = (await headers()).get("x-cr-locale");
    if (headerLang && isLocale(headerLang)) htmlLang = headerLang;
  } catch {
    // Static generation without a request: English.
  }
  return (
    <html lang={htmlLang} data-scroll-behavior="smooth">
      <body className={`${inter.variable} font-sans`}>
        {/* First-visit locale detection: remember the browser language if the
            visitor has not chosen one (cookie creatoros_locale). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var l=navigator.language||'en-US';var c=l.slice(0,2).toLowerCase();if(c!=='en'&&c!=='es'&&c!=='fr'){c='en';}document.cookie='creatoros_locale='+c+';path=/;max-age=31536000;samesite=lax';}catch(e){}})();`,
          }}
        />
        <LocaleHtmlSync />
        {/* Site-wide New Year banner (Happy New Year 2027), dismissible. */}
        <NewYearBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Fixed to the viewport bottom, client-only. Rendered in document flow
            it shifted the whole page down once storage had been read, which was
            the largest contributor to the mobile CLS score. Fixed, it cannot
            move server-rendered HTML; controls underneath stay reachable because
            the bar scrolls with the page and can be dismissed at any time. */}
        <ConsentBanner />
        {/* First-party marketing-site page views for the platform admin dashboard. */}
        <SiteViewBeacon />
        {/* Captures utm_* / gclid / fbclid into a first-party cookie so the
            campaign that brought a visitor survives into signup and purchase. */}
        <Suspense fallback={null}>
          <UtmCapture />
        </Suspense>
        {/* Consent-gated ad tags (Google Ads / Meta pixel). No-ops until the
            visitor opts in to analytics and the IDs are configured. */}
        <ThirdPartyTags />
        {/* Consent-gated Chatzy support chat ("Sam from CreatorOS"). */}
        <ChatzyWidget />
        {/* Offline-only service worker: caches the static /offline page, never app data. */}
        <ServiceWorkerRegistrar />
        {children}
      </body>
    </html>
  );
}