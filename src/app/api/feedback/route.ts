import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(request: Request) {
  let body: { eventDate?: string | null; rating?: number; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const rating = body.rating;
  const message = body.message?.trim();
  if (typeof rating !== "number" || rating < 1 || rating > 5 || !Number.isInteger(rating)) {
    return NextResponse.json({ error: "rating must be an integer from 1 to 5." }, { status: 400 });
  }
  if (!message || message.length < 3) {
    return NextResponse.json({ error: "Please add a short message (at least a few characters)." }, { status: 400 });
  }
  if (message.length > 4000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  let eventDate: string | null = null;
  if (body.eventDate) {
    const d = body.eventDate.trim();
    if (!DATE_RE.test(d)) {
      return NextResponse.json({ error: "eventDate must be YYYY-MM-DD or empty." }, { status: 400 });
    }
    eventDate = d;
  }

  await prisma.feedback.create({
    data: { eventDate, rating, message },
  });

  return NextResponse.json({ ok: true });
}
