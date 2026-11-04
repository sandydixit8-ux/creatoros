"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, LayoutDashboard, Link2, Settings, ShoppingBag } from "lucide-react";
import { appNavActive } from "@/components/layout/app-nav";

/**
 * Bottom navigation for signed-in creators on phones.
 *
 * Only destinations that already exist in the dashboard are listed, so every
 * tap lands on a real route. The drawer remains the full menu; this bar is the
 * five things a creator checks between customers, not a second site map.
 */
const ITEMS = [
  { href: "/app", label: "Home", icon: LayoutDashboard },
  { href: "/app/bio", label: "Bio", icon: Link2 },
  { href: "/app/store", label: "Store", icon: ShoppingBag },
  { href: "/app/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      style={{ bottom: "var(--consent-height, 0px)" }}
      className="fixed inset-x-0 z-40 border-t border-navy-100 bg-white/95 backdrop-blur pb-safe transition-[bottom] duration-200 lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {ITEMS.map((item) => {
          const active = appNavActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-1.5 text-[11px] font-medium transition-colors ${
                  active ? "text-brand-700" : "text-navy-500 hover:text-navy-900"
                }`}
              >
                <item.icon className={`h-5 w-5 ${active ? "text-brand-600" : "text-navy-400"}`} aria-hidden />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
