"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

const SUGGESTIONS = [
  "How did traffic change vs the previous period?",
  "Which countries drove the most visitors?",
  "Which links got the most clicks?",
  "Where should I focus to grow conversions?",
];

export function AnalyticsAssistant({ range, available }: { range: string; available: boolean }) {
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [credits, setCredits] = useState<number | null | undefined>(undefined);

  async function ask(q: string) {
    const trimmed = q.trim();
    if (!trimmed || busy) return;
    setBusy(true);
    setError("");
    setAnswer("");
    try {
      const res = await fetch("/api/analytics/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, range }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) {
        setError(j?.error?.message || "The assistant couldn't answer just now.");
        return;
      }
      setAnswer(j.data.answer);
      setCredits(j.data.creditsRemaining);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-night-700 bg-night-900 p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-semibold text-white">
          <Sparkles className="h-4 w-4 text-brand-500" /> Ask your data
        </h2>
        {credits !== undefined && credits !== null && (
          <span className="text-xs text-night-400">{credits} credits left</span>
        )}
      </div>

      {!available ? (
        <p className="text-sm text-night-400">The analytics assistant isn&apos;t enabled on this workspace.</p>
      ) : (
        <>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void ask(question);
            }}
            className="flex gap-2"
          >
            <input
              className="min-w-0 flex-1 rounded-xl border border-night-600 bg-night-950 px-3 py-2 text-sm text-night-100 placeholder:text-night-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              placeholder="Ask about your traffic, links or conversions..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={500}
              aria-label="Ask the analytics assistant"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-500 disabled:opacity-50"
              disabled={busy || question.trim().length < 3}
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Ask"}
            </button>
          </form>

          <div className="mt-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                disabled={busy}
                onClick={() => {
                  setQuestion(s);
                  void ask(s);
                }}
                className="rounded-full border border-night-600 bg-night-950/40 px-3 py-1.5 text-xs text-ink-secondary transition-colors hover:border-night-500 hover:text-white disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>

          {error && <p className="mt-3 text-sm text-red-400" role="status">{error}</p>}
          {answer && (
            <div
              className="mt-3 whitespace-pre-wrap break-words rounded-2xl border border-[#1E293B] bg-[#0B1020] px-6 py-5 text-[16px] font-normal leading-[1.6] text-[#F8FAFC] [&_*]:text-[#F8FAFC] [&_strong]:font-semibold [&_strong]:text-white [&_a]:text-brand-400 [&_a]:underline"
              role="status"
              aria-live="polite"
              data-testid="analytics-assistant-answer"
              style={{ color: "#F8FAFC", backgroundColor: "#0B1020" }}
            >
              {answer}
            </div>
          )}
        </>
      )}
    </div>
  );
}
