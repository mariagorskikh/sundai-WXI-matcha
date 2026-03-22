import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Partners",
  description: "Women X Innovators and Sunday Club—MIT’s weekly hacker meetup—co-host AI Coding with Matcha.",
};

export default function PartnersPage() {
  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-3xl">
        <p className="pill mb-3 w-fit">Community × campus craft</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)]">Partners</h1>
        <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
          This series is a collaboration between two groups that care about inclusion, building, and showing up
          consistently.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="card border-[color-mix(in_oklab,var(--sakura)_45%,var(--border))] p-6">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)]">Women X Innovators</h2>
          <p className="mt-3 text-[var(--muted)]">
            A community that supports women and allies in technology and innovation—through events, storytelling, and
            networks that feel human (not corporate-grey).
          </p>
          <a
            className="mt-4 inline-flex text-sm font-semibold text-[var(--sakura-deep)] hover:underline"
            href="https://womenxinnovators.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Women X Innovators
          </a>
        </article>
        <article className="card border-[color-mix(in_oklab,var(--matcha)_45%,var(--border))] p-6">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)]">Sunday Club</h2>
          <p className="mt-3 text-[var(--muted)]">
            MIT’s weekly hacker club—an informal gathering for people who like to make things with code, hardware, and
            curiosity. Think: friendly peers, not gatekeeping.
          </p>
          <p className="mt-4 text-sm text-[var(--muted)]">
            Together we blend Sunday Club’s build culture with Women X Innovators’ welcoming, community-forward lens.
          </p>
        </article>
      </section>

      <section className="card p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-[var(--ink)]">Why green &amp; pink?</h2>
        <p className="mt-3 max-w-3xl text-[var(--muted)]">
          Matcha green nods to calm focus and playful learning. Pink highlights the Women X Innovators partnership—warm,
          bold, and intentional. The palette is a visual reminder that tech spaces can feel both rigorous and kind.
        </p>
        <Link className="btn-secondary mt-6 inline-flex" href="/">
          Back to home
        </Link>
      </section>
    </div>
  );
}
