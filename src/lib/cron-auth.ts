import { NextRequest, NextResponse } from "next/server";

/** Shared guard for /api/cron/* routes — checked against a header the external scheduler sends. */
export function requireCronSecret(req: NextRequest): NextResponse | null {
  const expected = process.env.CRON_SECRET;
  const provided = req.headers.get("x-cron-secret");
  if (!expected || provided !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}
