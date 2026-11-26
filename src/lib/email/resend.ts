import { Resend } from "resend";

let _resend: Resend | null = null;

/**
 * Sends an email via Resend, or logs it to the console when RESEND_API_KEY
 * isn't configured yet (local dev) — so the booking flow can be exercised
 * end-to-end without requiring every third-party key up front.
 */
export async function sendEmail(input: { to: string; subject: string; html: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    console.warn(
      `[email:skipped, no RESEND_API_KEY/EMAIL_FROM] to=${input.to} subject="${input.subject}"`,
    );
    return;
  }

  if (!_resend) _resend = new Resend(apiKey);
  await _resend.emails.send({ from, to: input.to, subject: input.subject, html: input.html });
}
