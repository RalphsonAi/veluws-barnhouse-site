import ical from "node-ical";

export interface ParsedBlock {
  uid: string;
  start: Date;
  end: Date;
  summary?: string;
}

/**
 * Pure parsing function — no network — so it can be unit-tested against a
 * checked-in fixture file that mimics Airbnb's real export shape.
 */
export function parseIcal(icsText: string): ParsedBlock[] {
  const parsed = ical.sync.parseICS(icsText);
  const blocks: ParsedBlock[] = [];

  for (const key of Object.keys(parsed)) {
    const event = parsed[key];
    if (!event || event.type !== "VEVENT") continue;
    if (!event.start || !event.end || !event.uid) continue;
    blocks.push({
      uid: event.uid,
      start: new Date(event.start),
      end: new Date(event.end),
      summary: typeof event.summary === "string" ? event.summary : event.summary?.val,
    });
  }

  return blocks;
}
