"use client";

import { useEffect } from "react";
import { useConsent } from "@/lib/use-consent";
import { adsConfig, isGtmContainerId } from "@/lib/ads/pixels";
import { installGtagShim } from "@/lib/ads/gtag-shim";

type AdsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: ((...args: unknown[]) => void) & {
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[];
    push: unknown;
    loaded: boolean;
    version: string;
  };
  _fbq?: unknown;
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
};

function loadGtag(gadsId?: string, ga4Id?: string) {
  const w = window as AdsWindow;
  const primaryId = gadsId || ga4Id;
  if (!primaryId) return;
  installGtagShim(w);
  const gtag = w.gtag as (...args: unknown[]) => void;
  // Announce Consent Mode v2 defaults before config so GA4 does not fall back
  // to its implicit "denied" state (which silently suppresses every beacon,
  // leaving Realtime empty even though the tag loaded fine).
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  gtag("js", new Date());
  gtag("consent", "update", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  });
  if (gadsId) gtag("config", gadsId, { anonymize_ip: true });
  if (ga4Id) gtag("config", ga4Id, { anonymize_ip: true });
  if (!document.getElementById("gtag-js")) {
    const s = document.createElement("script");
    s.id = "gtag-js";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`;
    document.head.appendChild(s);
  }
}

/**
 * Load the GTM container. Deliberately does not send a Google tag config:
 * GA4 is configured directly in `loadGtag` above, so the container must hold
 * only non-GA4 tags (Ads, Meta, …) to avoid double-counting pageviews.
 */
function loadGtm(containerId: string) {
  if (!isGtmContainerId(containerId)) return;
  if (document.getElementById("gtm-js")) return;
  const w = window as AdsWindow;
  w.dataLayer = w.dataLayer || [];
  const s = document.createElement("script");
  s.id = "gtm-js";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
  document.head.appendChild(s);
}

function loadMetaPixel(id: string) {
  const w = window as AdsWindow;
  if (!w.fbq) {
    const fbq = function (...args: unknown[]) {
      const n = fbq as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] };
      if (n.callMethod) n.callMethod(...args);
      else n.queue.push(args);
    } as unknown as NonNullable<AdsWindow["fbq"]>;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    w.fbq = fbq;
    w._fbq = fbq;
  }
  if (!document.getElementById("meta-pixel")) {
    const s = document.createElement("script");
    s.id = "meta-pixel";
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
  }
  w.fbq("init", id);
  w.fbq("track", "PageView");
}

function loadClarity(projectId: string) {
  const w = window as AdsWindow;
  if (!w.clarity) {
    const clarity = function (...args: unknown[]) {
      const c = clarity as unknown as { q?: unknown[] };
      (c.q = c.q || []).push(args);
    } as unknown as NonNullable<AdsWindow["clarity"]>;
    w.clarity = clarity;
  }
  if (!document.getElementById("clarity-js")) {
    const s = document.createElement("script");
    s.id = "clarity-js";
    s.async = true;
    s.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;
    document.head.appendChild(s);
  }
}

export function ThirdPartyTags() {
  const { analyticsAllowed } = useConsent();
  const { googleAdsId, metaPixelId, gaMeasurementId, clarityProjectId, gtmId } = adsConfig();

  useEffect(() => {
    if (!analyticsAllowed) return;
    if (googleAdsId || gaMeasurementId) loadGtag(googleAdsId, gaMeasurementId);
    // Load GTM after gtag so the consent-mode defaults are already queued in
    // the shared dataLayer when the container starts evaluating triggers.
    if (gtmId) loadGtm(gtmId);
    if (metaPixelId) loadMetaPixel(metaPixelId);
    if (clarityProjectId) loadClarity(clarityProjectId);
  }, [analyticsAllowed, googleAdsId, gaMeasurementId, gtmId, metaPixelId, clarityProjectId]);

  return null;
}
