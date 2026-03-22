import type { Metadata } from "next";
import { FeedbackForm } from "@/components/feedback/FeedbackForm";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Share how the AI Coding with Matcha sessions went—ratings and notes for organizers.",
};

export default function FeedbackPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-3xl">
        <p className="pill mb-3 w-fit">Private to organizers · helps us improve</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)]">Feedback</h1>
        <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
          Tell us what worked, what felt confusing, and what you’d love next time. Honest feedback makes this series better
          for everyone.
        </p>
      </header>
      <FeedbackForm />
    </div>
  );
}
