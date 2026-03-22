import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const eventDate = searchParams.get("eventDate");
  const list = searchParams.get("list");

  if (list === "1") {
    const dates = searchParams.get("dates")?.split(",").filter((d) => DATE_RE.test(d)) ?? [];
    if (!dates.length) {
      return NextResponse.json({ counts: {} });
    }
    const grouped = await prisma.rsvp.groupBy({
      by: ["eventDate"],
      where: { eventDate: { in: dates } },
      _count: { id: true },
    });
    const counts: Record<string, number> = {};
    for (const d of dates) counts[d] = 0;
    for (const row of grouped) {
      counts[row.eventDate] = row._count.id;
    }
    return NextResponse.json({ counts });
  }

  if (!eventDate || !DATE_RE.test(eventDate)) {
    return NextResponse.json({ error: "Provide eventDate=YYYY-MM-DD or list=1&dates=..." }, { status: 400 });
  }

  const count = await prisma.rsvp.count({ where: { eventDate } });
  return NextResponse.json({ eventDate, count });
}

export async function POST(request: Request) {
  let body: { eventDate?: string; name?: string; email?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const eventDate = body.eventDate?.trim();
  if (!eventDate || !DATE_RE.test(eventDate)) {
    return NextResponse.json({ error: "eventDate must be YYYY-MM-DD." }, { status: 400 });
  }

  const name = body.name?.trim() || null;
  const email = body.email?.trim().toLowerCase() || null;

  if (email) {
    await prisma.rsvp.upsert({
      where: {
        eventDate_email: { eventDate, email },
      },
      update: { name },
      create: { eventDate, name, email },
    });
  } else {
    await prisma.rsvp.create({
      data: { eventDate, name },
    });
  }

  const count = await prisma.rsvp.count({ where: { eventDate } });
  return NextResponse.json({ ok: true, eventDate, count });
}

export async function DELETE(request: Request) {
  let body: { eventDate?: string; email?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const eventDate = body.eventDate?.trim();
  const email = body.email?.trim().toLowerCase();
  if (!eventDate || !DATE_RE.test(eventDate) || !email) {
    return NextResponse.json({ error: "Provide eventDate and email to cancel." }, { status: 400 });
  }

  await prisma.rsvp.deleteMany({ where: { eventDate, email } });
  const count = await prisma.rsvp.count({ where: { eventDate } });
  return NextResponse.json({ ok: true, eventDate, count });
}
