import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

/**
 * Returns the occupied date ranges for the next ~18 months so the booking
 * page can grey out unavailable dates in the calendar. Only CONFIRMED
 * bookings (and synced/manual blocked dates) count as occupied — a PENDING
 * request doesn't reserve the date, so it doesn't show as unavailable to
 * other visitors. This is a display aid only — the real check happens again
 * server-side when a request is submitted.
 */
export async function GET() {
  const rangeStart = new Date();
  const rangeEnd = new Date();
  rangeEnd.setMonth(rangeEnd.getMonth() + 18);

  const [bookings, blocked] = await Promise.all([
    prisma.booking.findMany({
      where: {
        startDate: { lt: rangeEnd },
        endDate: { gt: rangeStart },
        status: "CONFIRMED",
      },
      select: { startDate: true, endDate: true, type: true, timeSlot: true },
    }),
    prisma.blockedDate.findMany({
      where: { startDate: { lt: rangeEnd }, endDate: { gt: rangeStart } },
      select: { startDate: true, endDate: true },
    }),
  ]);

  return NextResponse.json({
    // Under the MVP rules (lib/availability/rules.ts) any booking — overnight
    // or workshop — blocks the whole property for that date, so every row
    // here is shown as occupied regardless of type.
    occupied: [
      ...bookings.map((b) => ({ start: b.startDate, end: b.endDate })),
      ...blocked.map((b) => ({ start: b.startDate, end: b.endDate })),
    ],
  });
}
