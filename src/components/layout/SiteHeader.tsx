import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "/schedule", label: "Schedule & RSVP" },
  { href: "/chat", label: "Matcha Guide" },
  { href: "/feedback", label: "Feedback" },
  { href: "/about", label: "About" },
  { href: "/partners", label: "Partners" },
  { href: "/faq", label: "FAQ" },
  { href: "/conduct", label: "Guidelines" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--surface)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:py-4">
        <Link href="/" className="group flex items-center gap-2 font-semibold tracking-tight text-[var(--ink)]">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[var(--matcha)] text-lg shadow-sm ring-1 ring-black/5 transition group-hover:scale-[1.02]">
            🍵
          </span>
          <span className="leading-tight">
            AI Coding
            <span className="block text-xs font-normal text-[var(--muted)]">with Matcha</span>
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-1 gap-y-2 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
