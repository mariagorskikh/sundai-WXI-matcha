import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card mx-auto max-w-lg p-8 text-center">
      <p className="text-4xl">🍵</p>
      <h1 className="font-display mt-4 text-2xl font-semibold text-[var(--ink)]">Page not found</h1>
      <p className="mt-2 text-[var(--muted)]">This URL isn’t steeped yet. Try the home page or schedule.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link className="btn-primary" href="/">
          Home
        </Link>
        <Link className="btn-secondary" href="/schedule">
          RSVP
        </Link>
      </div>
    </div>
  );
}
