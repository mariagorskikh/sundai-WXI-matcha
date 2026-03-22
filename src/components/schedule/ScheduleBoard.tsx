"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  addMonths,
  format,
  isBefore,
  startOfDay,
  subMonths,
} from "date-fns";
import { ChevronLeft, ChevronRight, PartyPopper } from "lucide-react";
import {
  EVENT_LOCATION,
  EVENT_TIME_LABEL,
  getMonthGrid,
  getUpcomingSundays,
  isInDisplayedMonth,
  isSundayInSeries,
  monthLabel,
  parseEventDateKey,
  toEventDateKey,
} from "@/lib/sundays";

type Counts = Record<string, number>;

async function fetchCounts(dates: string[]): Promise<Counts> {
  if (!dates.length) return {};
  const params = new URLSearchParams({ list: "1", dates: dates.join(",") });
  const res = await fetch(`/api/rsvp?${params}`);
  if (!res.ok) return {};
  const data = (await res.json()) as { counts?: Counts };
  return data.counts ?? {};
}

export function ScheduleBoard() {
  const [cursor, setCursor] = useState(() => new Date());
  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const grid = useMemo(() => getMonthGrid(year, month), [year, month]);
  const sundayKeysInGrid = useMemo(
    () => grid.filter(isSundayInSeries).map(toEventDateKey),
    [grid],
  );

  const upcoming = useMemo(() => getUpcomingSundays(10), []);
  const upcomingKeys = useMemo(() => upcoming.map(toEventDateKey), [upcoming]);

  const [counts, setCounts] = useState<Counts>({});
  const [selected, setSelected] = useState<string | null>(upcomingKeys[0] ?? null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshCounts = useCallback(async (keys: string[]) => {
    const unique = [...new Set(keys)];
    const next = await fetchCounts(unique);
    setCounts((prev) => ({ ...prev, ...next }));
  }, []);

  useEffect(() => {
    void refreshCounts([...new Set([...sundayKeysInGrid, ...upcomingKeys])]);
  }, [refreshCounts, sundayKeysInGrid, upcomingKeys]);

  const onRsvp = async () => {
    if (!selected) return;
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventDate: selected, name: name || undefined, email: email || undefined }),
      });
      const data = (await res.json()) as { count?: number; error?: string };
      if (!res.ok) throw new Error(data.error ?? "RSVP failed");
      setCounts((prev) => ({ ...prev, [selected]: data.count ?? prev[selected] }));
      setStatus("You’re on the list! See you there 🍵");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const onCancel = async () => {
    if (!selected || !email.trim()) {
      setStatus("Add the same email you used to RSVP to cancel.");
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/rsvp", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventDate: selected, email }),
      });
      const data = (await res.json()) as { count?: number; error?: string };
      if (!res.ok) throw new Error(data.error ?? "Could not cancel");
      setCounts((prev) => ({ ...prev, [selected]: data.count ?? 0 }));
      setStatus("RSVP removed for that email.");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const today = startOfDay(new Date());

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="card p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            className="rounded-full border border-[var(--border)] bg-white/80 p-2 text-[var(--ink)] hover:bg-white"
            onClick={() => setCursor((d) => subMonths(d, 1))}
            aria-label="Previous month"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h2 className="font-display text-lg font-semibold text-[var(--ink)]">{monthLabel(year, month)}</h2>
          <button
            type="button"
            className="rounded-full border border-[var(--border)] bg-white/80 p-2 text-[var(--ink)] hover:bg-white"
            onClick={() => setCursor((d) => addMonths(d, 1))}
            aria-label="Next month"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Sundays are highlighted. RSVP counts update live for the community.
        </p>
        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="py-2">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {grid.map((day) => {
            const key = toEventDateKey(day);
            const inMonth = isInDisplayedMonth(day, year, month);
            const isSun = isSundayInSeries(day);
            const isPast = isBefore(day, today) && format(day, "yyyy-MM-dd") !== format(today, "yyyy-MM-dd");
            const count = counts[key] ?? 0;
            const active = selected === key;
            return (
              <button
                key={key}
                type="button"
                disabled={!isSun || isPast}
                onClick={() => {
                  if (!isSun || isPast) return;
                  setSelected(key);
                  setStatus(null);
                }}
                className={`min-h-[72px] rounded-2xl border px-1 py-2 text-left text-xs transition ${
                  !inMonth ? "opacity-40" : ""
                } ${
                  !isSun
                    ? "cursor-default border-transparent bg-transparent"
                    : isPast
                      ? "cursor-not-allowed border-[var(--border)] bg-black/[0.03] text-[var(--muted)] line-through"
                      : active
                        ? "border-[var(--matcha-deep)] bg-[color-mix(in_oklab,var(--matcha-light)_55%,white)] shadow-sm"
                        : "border-[var(--border)] bg-white/80 hover:border-[var(--matcha)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className={`font-semibold ${inMonth ? "text-[var(--ink)]" : "text-[var(--muted)]"}`}>
                    {format(day, "d")}
                  </span>
                  {isSun && !isPast ? (
                    <span className="rounded-full bg-white/80 px-1.5 py-0.5 text-[10px] font-bold text-[var(--matcha-deep)] ring-1 ring-black/5">
                      {count}
                    </span>
                  ) : null}
                </div>
                {isSun && !isPast ? <div className="mt-1 text-[10px] text-[var(--muted)]">tap to RSVP</div> : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-6">
        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--ink)]">One-click Sundays</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{EVENT_TIME_LABEL} · {EVENT_LOCATION}</p>
          <ul className="mt-4 space-y-2">
            {upcoming.map((d) => {
              const key = toEventDateKey(d);
              const c = counts[key] ?? 0;
              const active = selected === key;
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(key);
                      setStatus(null);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                      active
                        ? "border-[var(--matcha-deep)] bg-[color-mix(in_oklab,var(--matcha-light)_45%,white)]"
                        : "border-[var(--border)] bg-white/80 hover:border-[var(--matcha)]"
                    }`}
                  >
                    <span className="font-medium text-[var(--ink)]">{format(d, "EEEE, MMM d")}</span>
                    <span className="flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-[var(--matcha-deep)] ring-1 ring-black/5">
                      <PartyPopper className="h-3.5 w-3.5" aria-hidden />
                      {c} RSVP{c === 1 ? "" : "s"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--ink)]">RSVP details</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Selected date:{" "}
            <strong className="text-[var(--ink)]">
              {selected ? format(parseEventDateKey(selected), "PPP") : "Pick a Sunday"}
            </strong>
          </p>
          <div className="mt-4 space-y-3">
            <div>
              <label className="text-xs font-semibold text-[var(--muted)]" htmlFor="rsvp-name">
                Name (optional)
              </label>
              <input
                id="rsvp-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-2xl border border-[var(--border)] bg-white/90 px-4 py-2.5 text-sm outline-none focus:border-[var(--matcha)]"
                placeholder="How we should greet you"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[var(--muted)]" htmlFor="rsvp-email">
                Email (optional, for updates &amp; cancel)
              </label>
              <input
                id="rsvp-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-2xl border border-[var(--border)] bg-white/90 px-4 py-2.5 text-sm outline-none focus:border-[var(--matcha)]"
                placeholder="you@school.edu"
              />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn-primary" disabled={!selected || loading} onClick={() => void onRsvp()}>
              {loading ? "Saving…" : "Confirm RSVP"}
            </button>
            <button type="button" className="btn-secondary" disabled={!selected || loading} onClick={() => void onCancel()}>
              Cancel with email
            </button>
          </div>
          {status ? <p className="mt-3 text-sm text-[var(--ink)]">{status}</p> : null}
          <p className="mt-3 text-xs text-[var(--muted)]">
            Using the same email again updates your name for that Sunday. Without an email, RSVPs are anonymous headcount
            only.
          </p>
        </div>
      </div>
    </div>
  );
}
