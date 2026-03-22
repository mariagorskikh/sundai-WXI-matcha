import Link from "next/link";
import { ArrowRight, CalendarHeart, MessageCircle, Sparkles } from "lucide-react";
import { EVENT_LOCATION, EVENT_TIME_LABEL } from "@/lib/sundays";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="pill mb-4 w-fit bg-white/70">
            <Sparkles className="h-3.5 w-3.5 text-[var(--sakura-deep)]" aria-hidden />
            Women X Innovators × Sunday Club @ MIT
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.25rem]">
            AI coding—
            <span className="bg-gradient-to-r from-[var(--matcha-deep)] to-[var(--sakura-deep)] bg-clip-text text-transparent">
              {" "}
              steeped in matcha
            </span>
            {" & community."}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            A weekly Sunday series for learning vibe coding with friendly support. No gatekeeping—just curiosity, good
            tools, and room to experiment together.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn-primary" href="/schedule">
              <CalendarHeart className="h-4 w-4" aria-hidden />
              View schedule &amp; RSVP
            </Link>
            <Link className="btn-secondary" href="/resources">
              Browse coding resources
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="card p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">When</dt>
              <dd className="mt-1 font-medium text-[var(--ink)]">Sundays · {EVENT_TIME_LABEL}</dd>
            </div>
            <div className="card p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Where</dt>
              <dd className="mt-1 font-medium text-[var(--ink)]">{EVENT_LOCATION}</dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <div className="card relative overflow-hidden p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--matcha-light)] opacity-60 blur-2xl" />
            <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-[var(--sakura)] opacity-50 blur-2xl" />
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">What you&apos;ll find</h2>
            <ul className="mt-5 space-y-4 text-[var(--muted)]">
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white text-sm shadow-sm ring-1 ring-black/5">
                  🍵
                </span>
                <span>
                  <strong className="text-[var(--ink)]">Matcha energy:</strong> calm focus, playful learning, and space
                  to ask &quot;dumb&quot; questions (there are none).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white text-sm shadow-sm ring-1 ring-black/5">
                  ✨
                </span>
                <span>
                  <strong className="text-[var(--ink)]">Tooling tours:</strong> Cursor, Claude Code, Codex-style
                  workflows—explained without jargon.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white text-sm shadow-sm ring-1 ring-black/5">
                  🤝
                </span>
                <span>
                  <strong className="text-[var(--ink)]">Community:</strong> Women X Innovators brings the pink—and
                  Sunday Club brings the MIT hacker spirit.
                </span>
              </li>
            </ul>
            <Link
              href="/chat"
              className="mt-8 flex items-center justify-between rounded-2xl border border-[var(--border)] bg-white/80 px-4 py-3 text-sm font-semibold text-[var(--matcha-deep)] shadow-sm transition hover:bg-white"
            >
              <span className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" aria-hidden />
                Ask the Matcha Guide (AI helper)
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Resources hub",
            body: "Friendly explainers on vibe coding, Cursor vs Claude Code vs Codex, and what to install first.",
            href: "/resources",
            cta: "Open resources",
          },
          {
            title: "RSVP & calendar",
            body: "See upcoming Sundays, how many friends are coming, and one-click RSVP.",
            href: "/schedule",
            cta: "Pick a Sunday",
          },
          {
            title: "Share feedback",
            body: "Tell us what landed—so every week feels more welcoming and useful.",
            href: "/feedback",
            cta: "Leave feedback",
          },
        ].map((card) => (
          <div key={card.title} className="card flex flex-col p-6">
            <h3 className="font-display text-lg font-semibold text-[var(--ink)]">{card.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">{card.body}</p>
            <Link className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--matcha-deep)] hover:underline" href={card.href}>
              {card.cta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}
