import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email/resend";
import { bookingConfirmedEmail } from "@/lib/email/templates";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const booking = await prisma.booking.findUnique({ where: { id } });
  if (!booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }
  if (booking.status !== "PENDING") {
    return NextResponse.json({ error: "Only pending requests can be confirmed" }, { status: 400 });
  }

  const updated = await prisma.booking.update({
    where: { id },
    data: { status: "CONFIRMED" },
  });

  const mail = bookingConfirmedEmail(updated);
  await sendEmail({ to: updated.guestEmail, subject: mail.subject, html: mail.html });

  return NextResponse.json(updated);
}
