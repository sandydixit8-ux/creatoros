"use client";

// Site-wide New Year banner (Happy New Year 2027).
//
// Rendered in normal document flow at the top of <body> via the root layout.
// Like the consent banner, it is client-only: it appears after hydration
// (no SSR output) so it cannot shift server-rendered HTML (CLS).
// It can be dismissed (persisted in localStorage) and auto-hides once
// the new year has started (2027-01-01).
import { useEffect, useState } from "react";

const DISMISS_KEY = "creatoros_new_year_banner_dismissed";

export function NewYearBanner() {
  const [visible, setVisible] = useState(true);

  // Hide for visitors who already dismissed it, and once the new year
  // has begun (the greeting only applies to the year that just started).
  useEffect(() => {
    const applyVisibility = () => {
      let dismissed = false;
      try {
        dismissed = Boolean(window.localStorage.getItem(DISMISS_KEY));
      } catch {
        // localStorage unavailable: banner stays until manually dismissed.
      }
      if (dismissed || new Date().getFullYear() >= 2027) {
        setVisible(false);
      }
    };
    applyVisibility();
  }, []);

  if (!visible) return null;

  const year = new Date().getFullYear();

  return (
    <section
      aria-label="New Year banner"
      data-testid="new-year-banner"
      className="w-full border-b border-navy-100 bg-night-900 text-white"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4 py-2.5 text-sm sm:px-6">
        <span>🎉 Happy New Year {year}!</span>
        <button
          type="button"
          aria-label="Dismiss New Year banner"
          data-testid="new-year-banner-dismiss"
          onClick={() => {
            try {
              window.localStorage.setItem(DISMISS_KEY, "1");
            } catch {
              // ignore
            }
            setVisible(false);
          }}
          className="ml-1 rounded px-1 text-base leading-none text-white/70 transition-colors hover:text-white"
        >
          ×
        </button>
      </div>
    </section>
  );
}
