import { describe, it, expect } from "vitest";
import { checkAvailabilityAgainst, rangesOverlap } from "@/lib/availability/rules";
import type { ExistingBooking } from "@/lib/availability/rules";

const d = (s: string) => new Date(s);

describe("rangesOverlap", () => {
  it("detects overlap and back-to-back non-overlap (endDate exclusive)", () => {
    expect(
      rangesOverlap(
        { startDate: d("2026-06-01"), endDate: d("2026-06-05") },
        { startDate: d("2026-06-04"), endDate: d("2026-06-10") },
      ),
    ).toBe(true);

    // check-out day === check-in day: not a conflict
    expect(
      rangesOverlap(
        { startDate: d("2026-06-01"), endDate: d("2026-06-05") },
        { startDate: d("2026-06-05"), endDate: d("2026-06-10") },
      ),
    ).toBe(false);
  });
});

describe("checkAvailabilityAgainst", () => {
  it("rejects an overnight request overlapping an existing overnight booking", () => {
    const existing: ExistingBooking[] = [
      { startDate: d("2026-07-01"), endDate: d("2026-07-05"), type: "OVERNIGHT", timeSlot: null },
    ];
    const result = checkAvailabilityAgainst(
      { startDate: d("2026-07-03"), endDate: d("2026-07-06"), type: "OVERNIGHT", timeSlot: null },
      existing,
    );
    expect(result.available).toBe(false);
  });

  it("rejects an overnight request overlapping an Airbnb-blocked date (modeled as OVERNIGHT)", () => {
    const existing: ExistingBooking[] = [
      { startDate: d("2026-08-10"), endDate: d("2026-08-15"), type: "OVERNIGHT", timeSlot: null },
    ];
    const result = checkAvailabilityAgainst(
      { startDate: d("2026-08-12"), endDate: d("2026-08-13"), type: "OVERNIGHT", timeSlot: null },
      existing,
    );
    expect(result.available).toBe(false);
  });

  it("rejects a workshop on a day already covered by an overnight booking", () => {
    const existing: ExistingBooking[] = [
      { startDate: d("2026-09-01"), endDate: d("2026-09-04"), type: "OVERNIGHT", timeSlot: null },
    ];
    const result = checkAvailabilityAgainst(
      { startDate: d("2026-09-02"), endDate: d("2026-09-03"), type: "WORKSHOP", timeSlot: "FULL_DAY" },
      existing,
    );
    expect(result.available).toBe(false);
  });

  it("rejects an overnight booking on a day already covered by a workshop", () => {
    const existing: ExistingBooking[] = [
      { startDate: d("2026-09-02"), endDate: d("2026-09-03"), type: "WORKSHOP", timeSlot: "MORNING" },
    ];
    const result = checkAvailabilityAgainst(
      { startDate: d("2026-09-01"), endDate: d("2026-09-04"), type: "OVERNIGHT", timeSlot: null },
      existing,
    );
    expect(result.available).toBe(false);
  });

  it("allows a MORNING and an AFTERNOON workshop to coexist on the same day", () => {
    const existing: ExistingBooking[] = [
      { startDate: d("2026-09-02"), endDate: d("2026-09-03"), type: "WORKSHOP", timeSlot: "MORNING" },
    ];
    const result = checkAvailabilityAgainst(
      { startDate: d("2026-09-02"), endDate: d("2026-09-03"), type: "WORKSHOP", timeSlot: "AFTERNOON" },
      existing,
    );
    expect(result.available).toBe(true);
  });

  it("rejects two MORNING workshops on the same day", () => {
    const existing: ExistingBooking[] = [
      { startDate: d("2026-09-02"), endDate: d("2026-09-03"), type: "WORKSHOP", timeSlot: "MORNING" },
    ];
    const result = checkAvailabilityAgainst(
      { startDate: d("2026-09-02"), endDate: d("2026-09-03"), type: "WORKSHOP", timeSlot: "MORNING" },
      existing,
    );
    expect(result.available).toBe(false);
  });

  it("rejects a FULL_DAY workshop when a half-day workshop already exists that day", () => {
    const existing: ExistingBooking[] = [
      { startDate: d("2026-09-02"), endDate: d("2026-09-03"), type: "WORKSHOP", timeSlot: "MORNING" },
    ];
    const result = checkAvailabilityAgainst(
      { startDate: d("2026-09-02"), endDate: d("2026-09-03"), type: "WORKSHOP", timeSlot: "FULL_DAY" },
      existing,
    );
    expect(result.available).toBe(false);
  });

  it("allows a request with no overlapping bookings at all", () => {
    const existing: ExistingBooking[] = [
      { startDate: d("2026-07-01"), endDate: d("2026-07-05"), type: "OVERNIGHT", timeSlot: null },
    ];
    const result = checkAvailabilityAgainst(
      { startDate: d("2026-07-10"), endDate: d("2026-07-12"), type: "OVERNIGHT", timeSlot: null },
      existing,
    );
    expect(result.available).toBe(true);
  });
});
