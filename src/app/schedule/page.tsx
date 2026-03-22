import type { Metadata } from "next";
import { ScheduleBoard } from "@/components/schedule/ScheduleBoard";

export const metadata: Metadata = {
  title: "Schedule & RSVP",
  description: "See upcoming Sundays at MIT and RSVP in one click. Live headcounts for the community.",
};

export default function SchedulePage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-3xl">
        <p className="pill mb-3 w-fit">Every Sunday · MIT · welcoming to all levels</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)]">Schedule &amp; RSVP</h1>
        <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
          Pick a date from the calendar or the quick list. Everyone can see how many friends are coming—bring a laptop if
          you have one, curiosity if you don&apos;t.
        </p>
      </header>
      <ScheduleBoard />
    </div>
  );
}
