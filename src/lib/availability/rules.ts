import type { BookingType, TimeSlot } from "@/lib/enums";

export interface DateRange {
  startDate: Date;
  endDate: Date; // exclusive
}

export interface ExistingBooking extends DateRange {
  type: BookingType;
  timeSlot: TimeSlot | null;
}

export interface AvailabilityRequest extends DateRange {
  type: BookingType;
  timeSlot: TimeSlot | null; // required when type === "WORKSHOP"
}

export function rangesOverlap(a: DateRange, b: DateRange): boolean {
  return a.startDate < b.endDate && b.startDate < a.endDate;
}

/**
 * Two workshop slots on an overlapping date range can coexist only if both are
 * half-day and on opposite halves of the day. A FULL_DAY slot, or two slots on
 * the same half, always conflicts.
 */
function workshopSlotsConflict(a: TimeSlot | null, b: TimeSlot | null): boolean {
  if (!a || !b) return true;
  if (a === "FULL_DAY" || b === "FULL_DAY") return true;
  return a === b;
}

export interface AvailabilityResult {
  available: boolean;
  reason?: string;
}

/**
 * Default MVP rule set (see plan): an overnight stay (or an Airbnb-blocked
 * range, passed in as an OVERNIGHT-shaped entry by the caller) occupies the
 * whole property for its full date range — no workshop can be booked on those
 * dates, and vice versa. Half-day workshops can coexist with each other.
 */
export function checkAvailabilityAgainst(
  request: AvailabilityRequest,
  existing: ExistingBooking[],
): AvailabilityResult {
  const overlapping = existing.filter((e) => rangesOverlap(request, e));

  for (const e of overlapping) {
    if (request.type === "OVERNIGHT" || e.type === "OVERNIGHT") {
      return {
        available: false,
        reason:
          e.type === "OVERNIGHT"
            ? "Those dates are already booked for an overnight stay."
            : "A workshop is already booked on one of those dates, which blocks overnight stays for the MVP's whole-property rule.",
      };
    }
    // both are WORKSHOP
    if (workshopSlotsConflict(request.timeSlot, e.timeSlot)) {
      return {
        available: false,
        reason: "That time slot overlaps another workshop booking that day.",
      };
    }
  }

  return { available: true };
}
