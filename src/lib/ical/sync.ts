import { prisma } from "@/lib/db";
import { parseIcal } from "./parse";
import { sendEmail } from "@/lib/email/resend";
import { icalSyncFailureEmail } from "@/lib/email/templates";

const FAILURE_ALERT_THRESHOLD = 3;

export interface SyncResult {
  ok: boolean;
  eventsImported?: number;
  error?: string;
}

/**
 * Fetches the Airbnb iCal feed and reconciles it into BlockedDate rows.
 *
 * Fail-safe, not fail-open: on any fetch/parse error, existing blocked dates
 * are left completely untouched and a FAILURE row is logged — a broken feed
 * must never silently allow a double-booking. Only rows with
 * source = AIRBNB_ICAL are touched; MANUAL blocks the owner added by hand are
 * never affected.
 */
export async function syncAirbnbIcal(url: string | undefined): Promise<SyncResult> {
  if (!url) {
    const result = { ok: false, error: "AIRBNB_ICAL_URL is not configured" };
    await logResult(result);
    return result;
  }

  let icsText: string;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`Airbnb calendar fetch failed: HTTP ${res.status}`);
    icsText = await res.text();
  } catch (err) {
    const result = { ok: false, error: (err as Error).message };
    await logResult(result);
    await maybeAlertOwner(result.error!);
    return result;
  }

  let blocks;
  try {
    blocks = parseIcal(icsText);
  } catch (err) {
    const result = { ok: false, error: `Failed to parse calendar: ${(err as Error).message}` };
    await logResult(result);
    await maybeAlertOwner(result.error!);
    return result;
  }

  // parseIcal doesn't throw on malformed/unexpected input — it just yields
  // zero events (see test/ical-parse.test.ts). Treat "parsed to nothing" as
  // suspicious rather than "the feed is now empty": if we previously had
  // Airbnb-sourced blocks, an empty result almost certainly means a bad
  // response (auth error page, empty body, etc.), not that every reservation
  // was cancelled at once. Refuse to wipe existing blocks in that case.
  if (blocks.length === 0) {
    const existingCount = await prisma.blockedDate.count({ where: { source: "AIRBNB_ICAL" } });
    if (existingCount > 0) {
      const result = {
        ok: false,
        error: `Feed parsed to zero events while ${existingCount} Airbnb-sourced blocks already exist — refusing to clear them, likely a bad response rather than an empty calendar`,
      };
      await logResult(result);
      await maybeAlertOwner(result.error!);
      return result;
    }
  }

  const seenUids = blocks.map((b) => b.uid);

  await prisma.$transaction(async (tx) => {
    for (const block of blocks) {
      await tx.blockedDate.upsert({
        where: { uid: block.uid },
        create: {
          source: "AIRBNB_ICAL",
          uid: block.uid,
          startDate: block.start,
          endDate: block.end,
          rawSummary: block.summary ?? null,
        },
        update: {
          startDate: block.start,
          endDate: block.end,
          rawSummary: block.summary ?? null,
        },
      });
    }
    // Remove AIRBNB_ICAL rows no longer present in the feed (e.g. a
    // cancelled reservation) — never touches MANUAL rows.
    await tx.blockedDate.deleteMany({
      where: {
        source: "AIRBNB_ICAL",
        uid: { notIn: seenUids.length > 0 ? seenUids : ["__none__"] },
      },
    });
  });

  const result: SyncResult = { ok: true, eventsImported: blocks.length };
  await logResult(result);
  return result;
}

async function logResult(result: SyncResult) {
  await prisma.icalSyncLog.create({
    data: {
      status: result.ok ? "SUCCESS" : "FAILURE",
      errorMessage: result.error ?? null,
      eventsImported: result.eventsImported ?? null,
    },
  });
}

async function maybeAlertOwner(lastError: string) {
  const recent = await prisma.icalSyncLog.findMany({
    orderBy: { ranAt: "desc" },
    take: FAILURE_ALERT_THRESHOLD,
  });
  const consecutiveFailures = recent.filter((r) => r.status === "FAILURE").length + 1; // +1 for the one not yet logged
  if (consecutiveFailures < FAILURE_ALERT_THRESHOLD) return;

  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL;
  if (!ownerEmail) return;

  const { subject, html } = icalSyncFailureEmail({ consecutiveFailures, lastError });
  await sendEmail({ to: ownerEmail, subject, html });
}
