import type { Metadata } from "next";
import { ChatClient } from "@/components/chat/ChatClient";

export const metadata: Metadata = {
  title: "Matcha Guide",
  description: "Friendly AI helper for vibe coding questions—Cursor, Claude Code, Codex, and Sunday Club basics.",
};

export default function ChatPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-3xl">
        <p className="pill mb-3 w-fit">OpenAI-powered · server-side</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)]">Matcha Guide</h1>
        <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
          Ask detailed questions about tools, workflows, and what to try first. Tone: warm, patient, and practical—like a
          friend who actually reads release notes.
        </p>
      </header>
      <ChatClient />
    </div>
  );
}
