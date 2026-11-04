"use client";

import { useRef, useState } from "react";
import { RefreshCw } from "lucide-react";

interface Flag {
  id: string;
  flag: string;
  enabled: boolean;
}

const KNOWN_FLAGS = ["maintenance", "signups_open", "ai_coach", "ai_assistant", "email_delivery"];

export function FlagsPanel({ initial }: { initial: Flag[] }) {
  const [flags, setFlags] = useState(initial);
  const [error, setError] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const inFlight = useRef(false);

  const known = KNOWN_FLAGS.map((flag) => flags.find((f) => f.flag === flag) ?? { id: "", flag, enabled: true });
  const other = flags.filter((f) => !KNOWN_FLAGS.includes(f.flag));

  async function toggle(flag: Flag | { id: string; flag: string; enabled: boolean }) {
    if (inFlight.current) return;
    inFlight.current = true;
    const next = !flag.enabled;
    const previous = flags;
    setError("");
    setPending(flag.flag);
    if (flag.id) setFlags((prev) => prev.map((f) => (f.id === flag.id ? { ...f, enabled: next } : f)));

    try {
      const res = await fetch("/api/admin/flags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flag: flag.flag, enabled: next }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) {
        // Roll the optimistic switch back so the UI never claims a change
        // the server rejected.
        setFlags(previous);
        setError(json?.error?.message || `Could not update ${flag.flag}.`);
        return;
      }
      setFlags((prev) => {
        const exists = prev.some((f) => f.flag === flag.flag);
        return exists
          ? prev.map((f) => (f.flag === flag.flag ? { ...f, enabled: next } : f))
          : [...prev, { id: `${Date.now()}`, flag: flag.flag, enabled: next }];
      });
    } catch {
      setFlags(previous);
      setError(`Network error. ${flag.flag} was not changed.`);
    } finally {
      inFlight.current = false;
      setPending(null);
    }
  }

  return (
    <div className="space-y-2">
      {error && (
        <div role="alert" className="card border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {known.concat(other).map((f) => (
        <div key={f.flag} className="card flex items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-medium text-navy-900">
              <RefreshCw className="h-3.5 w-3.5 shrink-0 text-navy-400" />
              <span className="break-words">{f.flag}</span>
            </div>
            <div className="text-xs text-navy-400">Global feature switch</div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={f.enabled}
            aria-label={`Toggle ${f.flag}`}
            aria-busy={pending === f.flag}
            disabled={pending !== null}
            onClick={() => toggle(f)}
            className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center disabled:opacity-60 sm:h-6 sm:w-11"
          >
            <span className={`relative block h-6 w-11 rounded-full transition-colors ${f.enabled ? "bg-brand-600" : "bg-navy-200"}`} aria-hidden>
              <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${f.enabled ? "left-[22px]" : "left-0.5"}`} />
            </span>
          </button>
        </div>
      ))}
    </div>
  );
}
