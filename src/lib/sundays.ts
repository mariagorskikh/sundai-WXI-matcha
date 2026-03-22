import {
  addDays,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfDay,
  startOfWeek,
} from "date-fns";

export const EVENT_TIME_LABEL = "2:00–4:00 PM ET";
export const EVENT_LOCATION = "MIT campus (room announced to RSVPs)";

/** Next `count` Sundays from today (includes today if it is Sunday). */
export function getUpcomingSundays(count: number): Date[] {
  const out: Date[] = [];
  let cur = startOfDay(new Date());
  if (cur.getDay() !== 0) {
    cur = addDays(cur, 7 - cur.getDay());
  }
  for (let i = 0; i < count; i++) {
    out.push(new Date(cur));
    cur = addDays(cur, 7);
  }
  return out;
}

export function toEventDateKey(d: Date): string {
  return format(d, "yyyy-MM-dd");
}

export function parseEventDateKey(key: string): Date {
  const [y, m, day] = key.split("-").map(Number);
  return new Date(y, m - 1, day);
}

export function getMonthGrid(year: number, monthIndex: number): Date[] {
  const first = new Date(year, monthIndex, 1);
  return eachDayOfInterval({
    start: startOfWeek(first, { weekStartsOn: 0 }),
    end: endOfWeek(endOfMonth(first), { weekStartsOn: 0 }),
  });
}

export function isSundayInSeries(d: Date): boolean {
  return d.getDay() === 0;
}

export function monthLabel(year: number, monthIndex: number): string {
  return format(new Date(year, monthIndex, 1), "MMMM yyyy");
}

export function isInDisplayedMonth(d: Date, year: number, monthIndex: number): boolean {
  return isSameMonth(d, new Date(year, monthIndex, 1));
}
