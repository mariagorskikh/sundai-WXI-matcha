import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Common questions about AI Coding with Matcha—beginners, tools, RSVP, and what to bring.",
};

const faqs = [
  {
    q: "Do I need to know how to code already?",
    a: "No. You should be able to use a laptop and describe what you want to build or learn. We’ll meet you where you are.",
  },
  {
    q: "What should I bring?",
    a: "A laptop if you have one. If you don’t, come anyway—pairing and note-taking still help.",
  },
  {
    q: "Is this only for MIT students?",
    a: "Sunday Club is MIT-rooted, but friends and visitors often join—check the RSVP notes for any week-specific limits.",
  },
  {
    q: "What tools will we use?",
    a: "We’ll demo workflows in Cursor, Claude Code, and Codex-style integrations—see the Resources page for a plain-language comparison.",
  },
  {
    q: "How do RSVPs work?",
    a: "Pick a Sunday on the schedule page. If you RSVP with email, you can update your name later or cancel with the same email.",
  },
  {
    q: "What is the Matcha Guide chatbot?",
    a: "A friendly AI helper (powered by OpenAI) that answers questions about tools and vibe coding. Don’t paste secrets into it.",
  },
];

export default function FaqPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-3xl">
        <p className="pill mb-3 w-fit">Quick answers</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)]">FAQ</h1>
        <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
          Still stuck? Ask the{" "}
          <Link className="font-semibold text-[var(--matcha-deep)] hover:underline" href="/chat">
            Matcha Guide
          </Link>{" "}
          or say hi in person at the event.
        </p>
      </header>
      <div className="grid gap-4">
        {faqs.map((item) => (
          <details key={item.q} className="card group p-5 open:bg-white">
            <summary className="cursor-pointer list-none font-semibold text-[var(--ink)] marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="mr-2 text-[var(--matcha-deep)] group-open:rotate-90">▸</span>
              {item.q}
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
