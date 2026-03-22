import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import { EVENT_LOCATION, EVENT_TIME_LABEL } from "@/lib/sundays";

export const metadata: Metadata = {
  title: "About the event",
  description: "What AI Coding with Matcha is, who it is for, and what happens on a typical Sunday.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-3xl">
        <p className="pill mb-3 w-fit">In person · beginner-friendly · collaborative</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)]">About</h1>
        <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
          AI Coding with Matcha is a weekly Sunday meetup for learning vibe coding with AI tools—hosted with{" "}
          <strong className="text-[var(--ink)]">Women X Innovators</strong> and{" "}
          <strong className="text-[var(--ink)]">Sunday Club</strong> at MIT.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--ink)]">What happens here?</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[var(--muted)]">
            <li>Short intros—what are we building or learning today?</li>
            <li>Hands-on time with tools like Cursor, Claude Code, and Codex-style workflows.</li>
            <li>Room to ask questions without performance pressure.</li>
            <li>Optional tea break energy—matcha optional, curiosity required.</li>
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Who is it for?</h2>
          <p className="mt-4 text-[var(--muted)]">
            Students, designers, researchers, founders—anyone who wants to build with AI assistance without pretending to
            be an expert. If you can describe what you want, you can learn here.
          </p>
          <p className="mt-3 flex items-start gap-2 text-sm text-[var(--muted)]">
            <Heart className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sakura-deep)]" aria-hidden />
            Women X Innovators centers inclusion in tech; Sunday Club brings MIT’s weekly hacker spirit. Together: warm
            + rigorous.
          </p>
        </div>
      </section>

      <section className="card p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-[var(--ink)]">Logistics</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">When</dt>
            <dd className="mt-1 text-[var(--ink)]">Sundays · {EVENT_TIME_LABEL}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Where</dt>
            <dd className="mt-1 text-[var(--ink)]">{EVENT_LOCATION}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-[var(--muted)]">
          Exact room details are shared with RSVPs—campus buildings can change week to week.
        </p>
        <Link className="btn-primary mt-6 inline-flex" href="/schedule">
          RSVP for the next Sunday
        </Link>
      </section>
    </div>
  );
}
