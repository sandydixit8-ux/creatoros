"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand/brand-mark";
import { LanguageSwitcher } from "@/components/language/LanguageSwitcher";
import { useTranslation } from "@/lib/i18n/useTranslation";

const DEFAULT_NAV = [
  { key: "nav.features", href: "/#features" },
  { key: "nav.product", href: "/#product" },
  { key: "nav.pricing", href: "/#pricing" },
  { key: "nav.blog", href: "/blog" },
  { key: "nav.faq", href: "/#faq" },
];

export function SiteHeader({ nav = DEFAULT_NAV }: { nav?: Array<{ key: string; href: string }> }) {
  const { t, locale } = useTranslation();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  // On localized pages, point "Blog" at the localized index.
  const localizedNav = nav.map((item) =>
    item.key === "nav.blog" && locale !== "en" ? { ...item, href: `/${locale}/blog` } : item
  );

  // The mobile menu covers the page, so the page must not scroll behind it.
  useEffect(() => {
    if (!open) return;
    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = bodyOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Move focus into the opened menu and return it to the toggle on close.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    return () => previouslyFocused?.focus?.();
  }, [open]);

  return (
    <header className="header-safe sticky top-0 z-50 border-b border-white/10 bg-night-950/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-ink" aria-label="CreatorOS home">
          <BrandMark />
          <span className="text-base tracking-tight">
            Creator<span className="bg-gradient-to-r from-brand-400 to-cyan-300 bg-clip-text text-transparent">OS</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {localizedNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink">
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <Link href="/auth/login" className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink">
            {t("cta.signIn")}
          </Link>
          <Link href="/auth/register" className="btn-primary">
            {t("cta.startFree")}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="site-nav-mobile"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="site-nav-mobile"
          ref={panelRef}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-night-900 px-4 pb-6 pt-3 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {localizedNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 py-3 text-base font-medium text-ink-secondary transition-colors hover:bg-white/5 hover:text-ink"
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-4">
              <LanguageSwitcher />
              <Link
                href="/auth/login"
                onClick={() => setOpen(false)}
                className="btn-secondary justify-center"
              >
                {t("cta.signIn")}
              </Link>
              <Link href="/auth/register" onClick={() => setOpen(false)} className="btn-primary justify-center">
                {t("cta.startFree")}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}