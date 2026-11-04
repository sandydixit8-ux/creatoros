"use client";

import { useEffect } from "react";

/**
 * Registers the offline-only service worker (see public/sw.js).
 *
 * Enabled in production, and in development only when NEXT_PUBLIC_SW=1 so the
 * E2E suite can exercise it. It caches one static page and never caches app
 * pages, API responses or user data.
 */
export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const enabled =
      process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_SW === "1";
    if (!enabled) return;

    const secure =
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    if (!secure) return;

    const register = () => {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch(() => {
          // A failed registration must never affect the page.
        });
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }, []);

  return null;
}
