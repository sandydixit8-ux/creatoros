import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "You're offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="card w-full max-w-sm space-y-4 text-center">
        <div className="text-4xl" aria-hidden="true">
          📡
        </div>
        <h1 className="text-xl font-bold text-navy-950">You&apos;re offline</h1>
        <p className="text-sm text-navy-600">
          This page needs a connection. Your saved work is not cached on this device, so
          nothing is shown from a previous session.
        </p>
        <p className="text-xs text-navy-500">
          Check your connection, then try again.
        </p>
        <Link href="/" className="btn-primary inline-flex w-full items-center justify-center">
          Try again
        </Link>
      </div>
    </main>
  );
}
