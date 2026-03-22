"use client";

import { format } from "date-fns";
import { useMemo, useState } from "react";
import { getUpcomingSundays, toEventDateKey } from "@/lib/sundays";

export function FeedbackForm() {
  const [eventDate, setEventDate] = useState<string>("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const options = useMemo(() => {
    const past = [{ value: "", label: "General / not tied to one date" }];
    const future = getUpcomingSundays(8).map((d) => ({
      value: toEventDateKey(d),
      label: format(d, "EEEE, MMM d, yyyy"),
    }));
    return [...past, ...future];
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventDate: eventDate || null,
          rating,
          message,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Could not send feedback");
      setStatus("Thank you—this helps us steep each week just right 🍵");
      setMessage("");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card max-w-xl p-6" onSubmit={(e) => void onSubmit(e)}>
      <div>
        <label className="text-xs font-semibold text-[var(--muted)]" htmlFor="fb-session">
          Which session? (optional)
        </label>
        <select
          id="fb-session"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          className="mt-1 w-full rounded-2xl border border-[var(--border)] bg-white/90 px-4 py-2.5 text-sm outline-none focus:border-[var(--matcha)]"
        >
          {options.map((o) => (
            <option key={o.value || "general"} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold text-[var(--muted)]">Rating</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                rating === n
                  ? "bg-[var(--matcha-deep)] text-white"
                  : "border border-[var(--border)] bg-white/80 text-[var(--muted)] hover:border-[var(--matcha)]"
              }`}
              onClick={() => setRating(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4">
        <label className="text-xs font-semibold text-[var(--muted)]" htmlFor="fb-msg">
          What should we know?
        </label>
        <textarea
          id="fb-msg"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-2xl border border-[var(--border)] bg-white/90 px-4 py-3 text-sm outline-none focus:border-[var(--matcha)]"
          placeholder="What worked, what felt confusing, what you’d love next time…"
        />
      </div>
      <button type="submit" className="btn-primary mt-4" disabled={loading}>
        {loading ? "Sending…" : "Send feedback"}
      </button>
      {status ? <p className="mt-3 text-sm text-[var(--ink)]">{status}</p> : null}
    </form>
  );
}
