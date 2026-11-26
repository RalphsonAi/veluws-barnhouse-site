import { site } from "@/content/site";

function formatDate(d: Date) {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function formatWhen(booking: { type: string; startDate: Date; endDate: Date; timeSlot: string | null }) {
  return booking.type === "OVERNIGHT"
    ? `${formatDate(booking.startDate)} → ${formatDate(booking.endDate)}`
    : `${formatDate(booking.startDate)} (${booking.timeSlot?.replace("_", " ").toLowerCase()})`;
}

/** Sent to the guest the moment a request is submitted — not a confirmation. */
export function bookingRequestReceivedEmail(booking: {
  type: string;
  startDate: Date;
  endDate: Date;
  timeSlot: string | null;
  guestName: string;
  priceCents: number;
  currency: string;
}) {
  const amount = (booking.priceCents / 100).toFixed(2);

  return {
    subject: `We've received your request — ${site.name}`,
    html: `
      <p>Hi ${booking.guestName},</p>
      <p>Thanks for your request to ${booking.type === "OVERNIGHT" ? "stay" : "book"} at ${site.name}. This isn't a confirmed booking yet — we'll reply within 24 hours to confirm or suggest another time.</p>
      <p><strong>When:</strong> ${formatWhen(booking)}<br/>
      <strong>Estimated total:</strong> ${amount} ${booking.currency}</p>
    `,
  };
}

/** Sent to the guest once the owner confirms a PENDING request in /admin. */
export function bookingConfirmedEmail(booking: {
  type: string;
  startDate: Date;
  endDate: Date;
  timeSlot: string | null;
  guestName: string;
  priceCents: number;
  currency: string;
}) {
  const amount = (booking.priceCents / 100).toFixed(2);

  return {
    subject: `Your booking at ${site.name} is confirmed`,
    html: `
      <p>Hi ${booking.guestName},</p>
      <p>Your ${booking.type === "OVERNIGHT" ? "stay" : "workshop/meeting booking"} at ${site.name} is confirmed.</p>
      <p><strong>When:</strong> ${formatWhen(booking)}<br/>
      <strong>Estimated total:</strong> ${amount} ${booking.currency}</p>
      <p>We'll be in touch with check-in details closer to your date.</p>
    `,
  };
}

/** Sent to the owner the moment a guest submits a request. */
export function ownerNewBookingRequestEmail(booking: {
  type: string;
  startDate: Date;
  endDate: Date;
  timeSlot: string | null;
  occasion: string | null;
  guestName: string;
  guestEmail: string;
  guestPhone: string | null;
  numGuests: number;
  notes: string | null;
  priceCents: number;
  currency: string;
}) {
  const amount = (booking.priceCents / 100).toFixed(2);

  return {
    subject: `New ${booking.type === "OVERNIGHT" ? "overnight" : "partial day"} request — ${booking.guestName}`,
    html: `
      <p>New booking request — review and confirm or cancel it from /admin.</p>
      <ul>
        <li><strong>Type:</strong> ${booking.type}${booking.occasion ? ` (${booking.occasion})` : ""}</li>
        <li><strong>When:</strong> ${formatWhen(booking)}</li>
        <li><strong>Guest:</strong> ${booking.guestName} (${booking.guestEmail}${booking.guestPhone ? `, ${booking.guestPhone}` : ""})</li>
        <li><strong>Guests:</strong> ${booking.numGuests}</li>
        <li><strong>Estimated total:</strong> ${amount} ${booking.currency}</li>
        ${booking.notes ? `<li><strong>Notes:</strong> ${booking.notes}</li>` : ""}
      </ul>
    `,
  };
}

export function icalSyncFailureEmail(input: { consecutiveFailures: number; lastError: string }) {
  return {
    subject: `${site.name}: Airbnb calendar sync has failed ${input.consecutiveFailures} times in a row`,
    html: `
      <p>The Airbnb iCal sync has failed ${input.consecutiveFailures} consecutive times.</p>
      <p><strong>Last error:</strong> ${input.lastError}</p>
      <p>Existing blocked dates are left untouched, but new Airbnb bookings won't be reflected on the
      website's calendar until this is fixed — please check the AIRBNB_ICAL_URL and the /admin page.</p>
    `,
  };
}
