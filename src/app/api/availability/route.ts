import { NextRequest, NextResponse } from "next/server";
import { checkAvailability } from "@/lib/availability";
import { BOOKING_TYPES, TIME_SLOTS, type BookingType, type TimeSlot } from "@/lib/enums";

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const type = params.get("type");
  const startDate = params.get("startDate");
  const endDate = params.get("endDate");
  const timeSlot = params.get("timeSlot");

  if (!type || !BOOKING_TYPES.includes(type as BookingType)) {
    return NextResponse.json({ error: "Invalid or missing 'type'" }, { status: 400 });
  }
  if (!startDate || !endDate) {
    return NextResponse.json({ error: "Missing 'startDate' or 'endDate'" }, { status: 400 });
  }
  if (timeSlot && !TIME_SLOTS.includes(timeSlot as TimeSlot)) {
    return NextResponse.json({ error: "Invalid 'timeSlot'" }, { status: 400 });
  }

  const result = await checkAvailability({
    type: type as BookingType,
    startDate: new Date(startDate),
    endDate: new Date(endDate),
    timeSlot: (timeSlot as TimeSlot) ?? null,
  });

  return NextResponse.json(result);
}
