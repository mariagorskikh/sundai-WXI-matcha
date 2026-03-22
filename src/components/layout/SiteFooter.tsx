import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-semibold text-[var(--ink)]">AI Coding with Matcha</p>
          <p className="mt-1 max-w-sm text-sm text-[var(--muted)]">
            A cozy Sunday series for learning vibe coding with Women X Innovators &amp; Sunday Club at MIT.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">Explore</span>
            <Link className="text-[var(--ink)] hover:underline" href="/resources">
              Resources
            </Link>
            <Link className="text-[var(--ink)] hover:underline" href="/schedule">
              RSVP
            </Link>
            <Link className="text-[var(--ink)] hover:underline" href="/chat">
              Matcha Guide
            </Link>
            <Link className="text-[var(--ink)] hover:underline" href="/conduct">
              Guidelines
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">Community</span>
            <a
              className="text-[var(--ink)] hover:underline"
              href="https://womenxinnovators.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Women X Innovators
            </a>
            <span className="text-[var(--muted)]">Sunday Club @ MIT</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--muted)]">
        Built with care for learners of all levels · MIT &amp; friends
      </div>
    </footer>
  );
}
