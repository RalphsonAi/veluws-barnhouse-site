// Single source of truth for prices. The server always recomputes the charge
// from this file — it never trusts a price submitted by the client. Flat
// rates only in v1 (no seasonal/dynamic pricing) — an explicit scope cut.
//
// overnight.perNightCents is an ESTIMATE informed by the live Airbnb listing
// (airbnb.nl/rooms/1268610541902341732, checked 2026-10-01): that listing
// showed a fee-inclusive total of €1,043 for 2 nights in Jan 2027 (~€521/night
// before backing out Airbnb's cleaning/service fees), and comparable Veluwe
// group houses nearby were listed around €520-660/night. €450 splits the
// difference as a starting direct-booking rate — Airbnb couldn't be scraped
// for the exact fee-free base rate, so confirm the final number with the
// owner (many hosts deliberately price direct bookings a bit below Airbnb to
// offset the ~15% Airbnb host+guest fees they're no longer paying).
//
// workshop rates have NO Airbnb equivalent (it only lists overnight stays) —
// still a genuine placeholder pending the owner's own decision.
export const pricing = {
  currency: "EUR",
  overnight: {
    perNightCents: 45000, // €450 / night — Airbnb-informed estimate, confirm with owner
    maxGuests: 10, // matches the real Airbnb listing capacity
  },
  workshop: {
    isPlaceholder: true,
    fullDayCents: 45000, // €450 / day — placeholder, no Airbnb equivalent to inform this
    halfDayCents: 27500, // €275 / half day — placeholder
    maxGuests: 15, // rough estimate (table seats 10; a bit more plausible without overnight beds)
  },
};

export function priceForBooking(input: {
  type: "OVERNIGHT" | "WORKSHOP";
  startDate: Date;
  endDate: Date;
  timeSlot?: "FULL_DAY" | "MORNING" | "AFTERNOON" | null;
}): number {
  if (input.type === "OVERNIGHT") {
    const nights = Math.round(
      (input.endDate.getTime() - input.startDate.getTime()) / 86_400_000,
    );
    return Math.max(nights, 1) * pricing.overnight.perNightCents;
  }
  return input.timeSlot === "FULL_DAY"
    ? pricing.workshop.fullDayCents
    : pricing.workshop.halfDayCents;
}
