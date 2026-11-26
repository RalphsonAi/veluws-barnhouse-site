import type { Prisma, PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/db";
import type { BookingType, TimeSlot } from "@/lib/enums";
import {
  checkAvailabilityAgainst,
  type AvailabilityResult,
  type ExistingBooking,
} from "./rules";

export type { AvailabilityResult } from "./rules";

type Client = PrismaClient | Prisma.TransactionClient;

async function loadExisting(
  db: Client,
  startDate: Date,
  endDate: Date,
): Promise<ExistingBooking[]> {
  const [bookings, blocked] = await Promise.all([
    db.booking.findMany({
      where: {
        startDate: { lt: endDate },
        endDate: { gt: startDate },
        status: "CONFIRMED",
      },
      select: { startDate: true, endDate: true, type: true, timeSlot: true },
    }),
    db.blockedDate.findMany({
      where: { startDate: { lt: endDate }, endDate: { gt: startDate } },
      select: { startDate: true, endDate: true },
    }),
  ]);

  const fromBookings: ExistingBooking[] = bookings.map((b) => ({
    startDate: b.startDate,
    endDate: b.endDate,
    type: b.type as BookingType,
    timeSlot: b.timeSlot as TimeSlot | null,
  }));

  // Airbnb / manual blocked dates behave like a full-property overnight booking.
  const fromBlocked: ExistingBooking[] = blocked.map((b) => ({
    startDate: b.startDate,
    endDate: b.endDate,
    type: "OVERNIGHT",
    timeSlot: null,
  }));

  return [...fromBookings, ...fromBlocked];
}

export async function checkAvailability(
  request: {
    type: BookingType;
    startDate: Date;
    endDate: Date;
    timeSlot: TimeSlot | null;
  },
  db: Client = prisma,
): Promise<AvailabilityResult> {
  const existing = await loadExisting(db, request.startDate, request.endDate);
  return checkAvailabilityAgainst(request, existing);
}

/**
 * The real backstop against double-booking: re-checks availability and
 * inserts the PENDING booking inside one transaction. On Postgres this also
 * takes a session-scoped advisory lock (a single property means a single lock
 * name is fine) so two concurrent requests can't both pass the availability
 * check before either has inserted its row. SQLite has no advisory locks, but
 * its single-writer-at-a-time model already serializes this for local dev.
 */
export async function withBookingLock<T>(
  fn: (tx: Prisma.TransactionClient) => Promise<T>,
): Promise<T> {
  return prisma.$transaction(async (tx) => {
    if (process.env.DATABASE_URL?.startsWith("postgres")) {
      await tx.$executeRawUnsafe(
        "SELECT pg_advisory_xact_lock(hashtext('veluws-barnhouse-booking'))",
      );
    }
    return fn(tx);
  });
}
