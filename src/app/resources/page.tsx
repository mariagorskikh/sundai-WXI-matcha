import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Bot, Code2, Terminal } from "lucide-react";

export const metadata: Metadata = {
  title: "Coding resources",
  description: "Vibe coding basics and plain-language comparisons of Cursor, Claude Code, and OpenAI Codex.",
};

const tools = [
  {
    name: "Cursor",
    icon: Code2,
    tagline: "The AI-first code editor",
    forWho: "You want chat, edits, and refactors inside a familiar VS Code–style app.",
    howItFeels: "You type in natural language in the sidebar or inline; Cursor suggests edits across files. Great for “sculpting” a project with guidance.",
    tradeoffs: "It’s a full editor—slightly more setup than a website, but very flexible.",
  },
  {
    name: "Claude Code",
    icon: Terminal,
    tagline: "Agent-style help in your terminal",
    forWho: "You’re comfortable in a terminal and want an assistant that can run commands, search the repo, and propose multi-step changes.",
    howItFeels: "More like pair-programming with an agent that can explore your codebase. Powerful for “do the next few steps for me” tasks.",
    tradeoffs: "Less visual than an editor; best if you like the command line.",
  },
  {
    name: "OpenAI Codex (cloud / IDE integrations)",
    icon: Bot,
    tagline: "Coding model + integrations",
    forWho: "You already use ChatGPT or an IDE plugin that routes code tasks to Codex-class models.",
    howItFeels: "Similar superpowers to other assistants—explain, generate, debug—depending on where it’s wired in (browser, IDE, or API).",
    tradeoffs: "The experience varies by surface; check which integration your team uses.",
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="max-w-3xl">
        <p className="pill mb-3 w-fit">For curious humans (no CS degree required)</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)]">Coding resources</h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
          This page is a gentle on-ramp to <strong className="text-[var(--ink)]">vibe coding</strong>—using AI tools to
          build faster while <em>you</em> stay in charge of goals, taste, and safety. Read top-to-bottom or jump to what
          you need.
        </p>
      </header>

      <section className="card p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <BookOpen className="mt-1 h-6 w-6 shrink-0 text-[var(--matcha-deep)]" aria-hidden />
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">Vibe coding in one minute</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[var(--muted)]">
              <li>
                <strong className="text-[var(--ink)]">Start with a small goal:</strong> a landing page, a script, a bug
                fix—not “build Uber.”
              </li>
              <li>
                <strong className="text-[var(--ink)]">Describe intent, not syntax:</strong> “Make a pink button that
                emails me” beats memorizing CSS.
              </li>
              <li>
                <strong className="text-[var(--ink)]">Review everything:</strong> AI is fast; you are the editor-in-chief.
              </li>
              <li>
                <strong className="text-[var(--ink)]">Iterate in public:</strong> share errors, screenshots, and weird
                outputs— that’s normal.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {tools.map((t) => (
          <article key={t.name} className="card flex flex-col p-6">
            <div className="flex items-center gap-2">
              <t.icon className="h-5 w-5 text-[var(--sakura-deep)]" aria-hidden />
              <h2 className="font-display text-lg font-semibold text-[var(--ink)]">{t.name}</h2>
            </div>
            <p className="mt-1 text-sm font-medium text-[var(--matcha-deep)]">{t.tagline}</p>
            <dl className="mt-4 space-y-3 text-sm text-[var(--muted)]">
              <div>
                <dt className="font-semibold text-[var(--ink)]">Best for</dt>
                <dd className="mt-1">{t.forWho}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--ink)]">How it usually feels</dt>
                <dd className="mt-1">{t.howItFeels}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--ink)]">Tradeoffs</dt>
                <dd className="mt-1">{t.tradeoffs}</dd>
              </div>
            </dl>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Tiny glossary</h2>
          <dl className="mt-4 space-y-3 text-sm text-[var(--muted)]">
            <div>
              <dt className="font-semibold text-[var(--ink)]">Repository (“repo”)</dt>
              <dd className="mt-1">A folder of code with history—like Google Docs track changes, but for files.</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ink)]">Terminal / shell</dt>
              <dd className="mt-1">A text window to run commands. Looks scary; it’s just chat with your computer.</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ink)]">API key</dt>
              <dd className="mt-1">A secret password for a service. Never paste it into public chats or screenshots.</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--ink)]">Prompt</dt>
              <dd className="mt-1">The instructions you give an AI. Clear prompts get clearer results.</dd>
            </div>
          </dl>
        </div>
        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Safety &amp; kindness basics</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            <li>Do not paste secrets (passwords, private keys, personal data) into AI tools.</li>
            <li>Check licenses if you ship code you didn’t write—open source has rules worth respecting.</li>
            <li>If something feels off (spam, harassment), tell an organizer—we keep this space gentle.</li>
          </ul>
          <Link className="btn-primary mt-6 inline-flex w-full sm:w-auto" href="/chat">
            Ask the Matcha Guide a specific question
          </Link>
        </div>
      </section>
    </div>
  );
}
