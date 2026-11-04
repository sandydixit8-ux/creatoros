"use client";

import { useState } from "react";

interface Ticket {
  id: string;
  subject: string;
  body: string;
  status: string;
  created_at: string;
  email?: string;
}

export function TicketsPanel({ initial, statuses }: { initial: Ticket[]; statuses: string[] }) {
  const [tickets, setTickets] = useState(initial);
  const [error, setError] = useState("");
  const [pending, setPending] = useState<string | null>(null);

  async function setStatus(t: Ticket, status: string) {
    if (status === t.status || pending !== null) return;
    setError("");
    setPending(t.id);
    // Show the chosen status immediately; roll back if the server rejects it.
    setTickets((prev) => prev.map((x) => (x.id === t.id ? { ...x, status } : x)));

    try {
      const res = await fetch(`/api/admin/tickets/${t.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) {
        setTickets((prev) => prev.map((x) => (x.id === t.id ? { ...x, status: t.status } : x)));
        setError(json?.error?.message || "Could not update the ticket status.");
        return;
      }
      // The panel only lists open and pending tickets, so resolved and closed
      // tickets leave the list. Pending stays visible.
      if (status === "resolved" || status === "closed") {
        setTickets((prev) => prev.filter((x) => x.id !== t.id));
      }
    } catch {
      setTickets((prev) => prev.map((x) => (x.id === t.id ? { ...x, status: t.status } : x)));
      setError("Network error. The ticket status was not changed.");
    } finally {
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
      {tickets.length === 0 && <div className="card p-6 text-center text-sm text-navy-500">No open tickets.</div>}
      {tickets.map((t) => (
        <div key={t.id} className="card p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-navy-900">{t.subject}</div>
              <div className="mt-0.5 text-xs text-navy-400">{t.email ?? "unknown"} · {new Date(t.created_at).toLocaleString()}</div>
            </div>
            <select
              value={t.status}
              disabled={pending !== null}
              aria-label={`Status for ${t.subject}`}
              onChange={(e) => setStatus(t, e.target.value)}
              className="input !w-32 !py-1.5 text-sm capitalize"
            >
              {statuses.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
          {t.body && <p className="mt-2 text-sm text-navy-600">{t.body}</p>}
        </div>
      ))}
    </div>
  );
}
