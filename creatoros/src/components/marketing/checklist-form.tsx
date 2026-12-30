"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export function ChecklistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    setStatus("sending");
    setMessage("");
    try {
      const params = new URLSearchParams(window.location.search);
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          consent,
          utm_source: params.get("utm_source") || "",
          utm_campaign: params.get("utm_campaign") || "",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: { message?: string } };
      if (!res.ok) throw new Error(data.error?.message || "Something went wrong. Please try again.");
      setStatus("done");
      setMessage(data.message || "Checklist sent to your inbox.");
    } catch (e) {
      setStatus("error");
      setMessage(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-6 text-center text-emerald-200" role="status">
        <p className="text-lg font-semibold">{message}</p>
        <p className="mt-2 text-sm text-ink-secondary">Check your inbox, then start building your bio page when you&apos;re ready.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 text-left">
      <div>
        <label htmlFor="lm-name" className="mb-1.5 block text-sm font-medium text-ink-secondary">
          First name <span className="text-ink-muted">(optional)</span>
        </label>
        <input
          id="lm-name"
          name="name"
          type="text"
          autoComplete="given-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-white/15 bg-night-800/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-400 focus:outline-none"
          placeholder="Alex"
        />
      </div>
      <div>
        <label htmlFor="lm-email" className="mb-1.5 block text-sm font-medium text-ink-secondary">
          Email address
        </label>
        <input
          id="lm-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-white/15 bg-night-800/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-400 focus:outline-none"
          placeholder="you@example.com"
        />
      </div>
      <label className="flex items-start gap-3 text-xs leading-relaxed text-ink-secondary">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-brand-500"
        />
        <span>
          I agree to receive the Creator Bio Launch Checklist and a short 3-email follow-up from CreatorOS. I can unsubscribe anytime.
        </span>
      </label>
      {status === "error" && (
        <p className="text-sm text-rose-300" role="alert">{message}</p>
      )}
      <button
        type="submit"
        disabled={status === "sending" || !consent}
        className="btn-primary w-full justify-center px-6 py-3 text-base disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Get the free checklist"}
        {status !== "sending" && <ArrowRight className="h-4 w-4" aria-hidden />}
      </button>
    </form>
  );
}
