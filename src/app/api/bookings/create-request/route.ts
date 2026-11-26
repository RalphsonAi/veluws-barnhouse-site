import { NextRequest, NextResponse } from "next/server";
import { withBookingLock } from "@/lib/availability";
import { checkAvailabilityAgainst, type ExistingBooking } from "@/lib/availability/rules";
import { priceForBooking, pricing } from "@/content/pricing";
import { sendEmail } from "@/lib/email/resend";
import { bookingRequestReceivedEmail, ownerNewBookingRequestEmail } from "@/lib/email/templates";
import { BOOKING_TYPES, TIME_SLOTS, type BookingType, type TimeSlot } from "@/lib/enums";

interface Body {
  type: BookingType;
  startDate: string;
  endDate: string;
  timeSlot: TimeSlot | null;
  occasion?: string;
  guestName: string;
  guestEmail: string;
  guestPhone?: string;
  numGuests: number;
  notes?: string;
}

class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return badRequest("Invalid JSON body");
  }

  if (!BOOKING_TYPES.includes(body.type)) return badRequest("Invalid 'type'");
  if (!body.startDate || !body.endDate) return badRequest("Missing dates");
  if (!body.guestName?.trim()) return badRequest("Missing guest name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.guestEmail ?? "")) return badRequest("Invalid email");
  if (!Number.isInteger(body.numGuests) || body.numGuests < 1) return badRequest("Invalid guest count");

  const startDate = new Date(body.startDate);
  const endDate = new Date(body.endDate);
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return badRequest("Invalid dates");
  }
  if (startDate < new Date(new Date().toDateString())) {
    return badRequest("Start date is in the past");
  }

  if (body.type === "OVERNIGHT") {
    if (endDate <= startDate) return badRequest("endDate must be after startDate for an overnight stay");
    if (body.numGuests > pricing.overnight.maxGuests) {
      return badRequest(`Max ${pricing.overnight.maxGuests} guests for an overnight stay`);
    }
  } else {
    if (!body.timeSlot || !TIME_SLOTS.includes(body.timeSlot)) {
      return badRequest("A valid timeSlot is required for a workshop booking");
    }
    if (body.numGuests > pricing.workshop.maxGuests) {
      return badRequest(`Max ${pricing.workshop.maxGuests} guests for a workshop booking`);
    }
  }

  const priceCents = priceForBooking({
    type: body.type,
    startDate,
    endDate,
    timeSlot: body.timeSlot,
  });

  // A request is a real DB row from the moment it's submitted (status
  // PENDING), but — unlike the old Stripe-backed flow — it never reserves
  // the dates against other guests: only a CONFIRMED booking does that (see
  // lib/availability/index.ts). The availability check here just protects
  // against requesting dates that are already CONFIRMED or Airbnb-blocked.
  let booking;
  try {
    booking = await withBookingLock(async (tx) => {
      const [activeBookings, blocked] = await Promise.all([
        tx.booking.findMany({
          where: {
            startDate: { lt: endDate },
            endDate: { gt: startDate },
            status: "CONFIRMED",
          },
          select: { startDate: true, endDate: true, type: true, timeSlot: true },
        }),
        tx.blockedDate.findMany({
          where: { startDate: { lt: endDate }, endDate: { gt: startDate } },
          select: { startDate: true, endDate: true },
        }),
      ]);

      const existing: ExistingBooking[] = [
        ...activeBookings.map((b) => ({
          startDate: b.startDate,
          endDate: b.endDate,
          type: b.type as BookingType,
          timeSlot: b.timeSlot as TimeSlot | null,
        })),
        ...blocked.map((b) => ({
          startDate: b.startDate,
          endDate: b.endDate,
          type: "OVERNIGHT" as const,
          timeSlot: null,
        })),
      ];

      const availability = checkAvailabilityAgainst(
        { type: body.type, startDate, endDate, timeSlot: body.timeSlot ?? null },
        existing,
      );
      if (!availability.available) {
        throw new HttpError(409, availability.reason ?? "Those dates are no longer available");
      }

      return tx.booking.create({
        data: {
          type: body.type,
          startDate,
          endDate,
          timeSlot: body.timeSlot ?? null,
          occasion: body.occasion?.trim() || null,
          guestName: body.guestName.trim(),
          guestEmail: body.guestEmail.trim(),
          guestPhone: body.guestPhone?.trim() || null,
          numGuests: body.numGuests,
          notes: body.notes?.trim() || null,
          priceCents,
          currency: pricing.currency,
          status: "PENDING",
        },
      });
    });
  } catch (err) {
    if (err instanceof HttpError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error("create-request: failed to save booking request", err);
    return NextResponse.json({ error: "Something went wrong submitting your request" }, { status: 500 });
  }

  const guestMail = bookingRequestReceivedEmail(booking);
  await sendEmail({ to: booking.guestEmail, subject: guestMail.subject, html: guestMail.html });

  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL;
  if (ownerEmail) {
    const ownerMail = ownerNewBookingRequestEmail(booking);
    await sendEmail({ to: ownerEmail, subject: ownerMail.subject, html: ownerMail.html });
  }

  return NextResponse.json({ bookingId: booking.id });
}
