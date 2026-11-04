"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { openCashfreeCheckout } from "@/lib/payments/cashfree-checkout";

export function EnrollmentForm(props: { courseId: string; isPaid: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ enrollmentId?: string; url?: string; message?: string } | null>(null);
  const inFlight = useRef(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    setResult(null);
    let handed = false;
    try {
      const endpoint = props.isPaid ? `/api/courses/${props.courseId}/checkout` : `/api/courses/${props.courseId}/enroll`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, phone }),
      });
      const j = await res.json();
      if (j.ok && j.data) {
        setResult(j.data);
        if (j.data.clientSessionId) {
          // Cashfree: the SDK opens checkout; there is no hosted URL to redirect to.
          await openCashfreeCheckout(j.data.clientSessionId, j.data.sdkMode === "sandbox" ? "sandbox" : "production");
          handed = true;
        } else if (j.data.url) {
          handed = true;
          window.location.href = j.data.url;
        }
      } else {
        setError(j.error?.message || "Something went wrong");
      }
    } catch {
      setError("Network error — please try again");
    } finally {
      inFlight.current = false;
      // Keep the button locked once checkout has been handed off; a second
      // submit there would create a duplicate order.
      if (!handed) setBusy(false);
    }
  }

  if (result?.url) return null;
  if (result?.enrollmentId) {
    return (
      <div className="flex-1 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
        <p className="font-medium">You&apos;re enrolled!</p>
        <p className="mt-1 text-emerald-700">Create an account with this email, then start learning in your dashboard.</p>
        <button type="button" onClick={() => router.push("/app/learn")} className="mt-2 font-medium text-emerald-700 underline hover:text-emerald-900">
          Go to My learning →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-wrap items-center gap-2" aria-busy={busy}>
      <input
        type="email"
        required
        autoComplete="email"
        inputMode="email"
        disabled={busy}
        className="input w-full !py-2 text-sm sm:w-52"
        placeholder="Your email"
        aria-label="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="input w-full !py-2 text-sm sm:w-40"
        placeholder="Name (optional)"
        autoComplete="name"
        aria-label="Your name (optional)"
        disabled={busy}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {props.isPaid && (
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          disabled={busy}
          className="input w-full !py-2 text-sm sm:w-40"
          placeholder="Phone"
          aria-label="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      )}
      {props.isPaid ? (
        <button type="submit" disabled={busy} className="btn-primary w-full !py-2 text-sm sm:w-auto">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Buy now"}
        </button>
      ) : (
        <button type="submit" disabled={busy} className="btn-primary w-full !py-2 text-sm sm:w-auto">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Enroll free"}
        </button>
      )}
      {error && (
        <p role="alert" className="w-full text-xs text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}