"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShieldCheck, X } from "lucide-react";
import { APP_NAV, appNavActive } from "@/components/layout/app-nav";
import { BrandMark } from "@/components/brand/brand-mark";

export function AppMobileNav({
  orgName,
  plan,
  isAdmin,
}: {
  orgName: string;
  plan: string;
  isAdmin: boolean;
}) {
  const [open, setOpen] = useState(false);
  // The drawer is portalled to <body>. It is `fixed inset-0`, but the dashboard
  // header carries `backdrop-blur`, and `backdrop-filter` makes that header a
  // containing block for fixed descendants — so a drawer left inside it
  // collapsed to the 64px header and looked like it was stuck behind the page.
  // The portal also lifts it out of the header's z-30 stacking context so it
  // clears the bottom tab bar (z-40). Portals only exist on the client.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Lock background scrolling while the drawer is open, restoring the previous
  // value so navigating from a page that had its own lock does not leave the
  // document stuck. `overflow: hidden` on `body` does not stop iOS Safari, so
  // the document element is locked too.
  useEffect(() => {
    if (!open) return;
    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = htmlOverflow;
    };
  }, [open]);

  // Focus management: move focus into the drawer, keep Tab inside it, close on
  // Escape, and hand focus back to the trigger on close.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const focusable = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);

    focusable()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [open]);

  const nav = isAdmin ? [...APP_NAV, { href: "/app/admin", label: "Admin", icon: ShieldCheck }] : APP_NAV;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="app-mobile-nav"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-navy-500 ring-1 ring-navy-200 transition-colors hover:bg-navy-50 hover:text-navy-900 lg:hidden"
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      {open && mounted
        ? createPortal(
        <div
          id="app-mobile-nav"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Dashboard menu"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-navy-950/50"
          />
          <div
            ref={panelRef}
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-navy-100 px-4">
              <Link href="/app" onClick={() => setOpen(false)} className="flex items-center gap-2 font-semibold text-navy-900">
                <BrandMark />
                <span>Creator<span className="text-brand-600">OS</span></span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-navy-500 ring-1 ring-navy-200 hover:bg-navy-50 hover:text-navy-900"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="Dashboard" className="flex-1 space-y-1 overflow-y-auto p-3">
              {nav.map((item) => {
                const active = appNavActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      active ? "bg-brand-50 text-brand-700" : "text-navy-600 hover:bg-navy-50 hover:text-navy-900"
                    }`}
                  >
                    <item.icon className="h-4 w-4" aria-hidden />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-navy-100 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <div className="rounded-xl bg-navy-900 p-3 text-white">
                <div className="truncate text-sm font-medium">{orgName}</div>
                <div className="mt-0.5 text-xs capitalize text-white/70">{plan} plan</div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )
        : null}
    </>
  );
}
