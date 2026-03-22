import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Community guidelines",
  description: "How we keep AI Coding with Matcha welcoming, safe, and fun for everyone.",
};

export default function ConductPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-3xl">
        <p className="pill mb-3 w-fit">Short &amp; sincere</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)]">Community guidelines</h1>
        <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
          We want this space to feel calm, curious, and respectful—like a good tea shop, not a shouting match.
        </p>
      </header>
      <section className="card max-w-3xl p-6 sm:p-8">
        <ul className="list-disc space-y-3 pl-5 text-[var(--muted)]">
          <li>
            <strong className="text-[var(--ink)]">Be kind:</strong> critique ideas, not people. No harassment, discrimination,
            or creepy behavior.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Share the room:</strong> help newcomers feel welcome; explain acronyms;
            invite questions.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Care with AI:</strong> don’t paste others’ private data or secrets into
            tools; respect licenses and attribution.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Ask for help:</strong> if something feels off, tell an organizer. We’ll
            listen.
          </li>
        </ul>
        <p className="mt-6 text-sm text-[var(--muted)]">
          Serious violations may mean being asked to leave—our priority is keeping the group safe for everyone.
        </p>
        <Link className="btn-primary mt-6 inline-flex" href="/feedback">
          Send private feedback
        </Link>
      </section>
    </div>
  );
}
