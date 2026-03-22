"use client";

import { useCallback, useRef, useState } from "react";
import { Loader2, Send } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const STARTER_PROMPTS = [
  "How is Cursor different from Claude Code for a beginner?",
  "What should I install before my first Sunday?",
  "What is vibe coding in plain English?",
];

export function ChatClient() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi! I’m your Matcha Guide 🍵 Ask me anything about vibe coding, Cursor, Claude Code, Codex-style tools, or what to expect at the Sunday meetup. I’ll explain like you’re human (because you are).",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }));
  };

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;
      setError(null);
      const nextUser: Msg = { role: "user", content: trimmed };
      const history = [...messages, nextUser];
      setMessages(history);
      setInput("");
      setLoading(true);
      scrollToBottom();

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.filter((m) => m.role === "user" || m.role === "assistant").slice(-16),
          }),
        });
        const data = (await res.json()) as { reply?: string; error?: string };
        if (!res.ok) {
          throw new Error(data.error ?? "Something went wrong.");
        }
        if (!data.reply) throw new Error("Empty reply.");
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply! }]);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Request failed.");
      } finally {
        setLoading(false);
        scrollToBottom();
      }
    },
    [loading, messages],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="card flex min-h-[420px] flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[min(100%,42rem)] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                  m.role === "user"
                    ? "bg-[var(--matcha-deep)] text-white"
                    : "border border-[var(--border)] bg-white/90 text-[var(--ink)]"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/90 px-4 py-3 text-sm text-[var(--muted)]">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Brewing an answer…
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        {error && (
          <div className="border-t border-[var(--border)] bg-[color-mix(in_oklab,var(--sakura)_25%,white)] px-4 py-2 text-sm text-[var(--ink)]">
            {error}
          </div>
        )}
        <form
          className="border-t border-[var(--border)] p-3 sm:p-4"
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
        >
          <label className="sr-only" htmlFor="matcha-chat-input">
            Message
          </label>
          <div className="flex gap-2">
            <textarea
              id="matcha-chat-input"
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. How do I use Cursor inline edits?"
              className="min-h-[52px] flex-1 resize-y rounded-2xl border border-[var(--border)] bg-white/90 px-4 py-3 text-sm text-[var(--ink)] outline-none ring-0 placeholder:text-[var(--muted)] focus:border-[var(--matcha)]"
            />
            <button type="submit" disabled={loading} className="btn-primary h-[52px] w-[52px] shrink-0 p-0" aria-label="Send">
              <Send className="h-5 w-5" />
            </button>
          </div>
        </form>
      </div>
      <aside className="card p-5">
        <h2 className="font-display text-base font-semibold text-[var(--ink)]">Try asking…</h2>
        <ul className="mt-3 space-y-2">
          {STARTER_PROMPTS.map((p) => (
            <li key={p}>
              <button
                type="button"
                className="w-full rounded-2xl border border-[var(--border)] bg-white/80 px-3 py-2 text-left text-sm text-[var(--muted)] transition hover:border-[var(--matcha)] hover:text-[var(--ink)]"
                onClick={() => void send(p)}
                disabled={loading}
              >
                {p}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
          The Matcha Guide uses OpenAI on the server. Don&apos;t paste secrets, passwords, or private keys.
        </p>
      </aside>
    </div>
  );
}
