import { NextRequest, NextResponse } from "next/server";
import { requireCronSecret } from "@/lib/cron-auth";
import { syncAirbnbIcal } from "@/lib/ical/sync";

export async function GET(req: NextRequest) {
  const unauthorized = requireCronSecret(req);
  if (unauthorized) return unauthorized;

  const result = await syncAirbnbIcal(process.env.AIRBNB_ICAL_URL);
  return NextResponse.json(result, { status: result.ok ? 200 : 502 });
}
