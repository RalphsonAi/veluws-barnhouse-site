import { prisma } from "@/lib/db";
import { CancelBookingButton } from "@/components/admin/CancelBookingButton";
import { ConfirmBookingButton } from "@/components/admin/ConfirmBookingButton";
import { ManualBlockForm } from "@/components/admin/ManualBlockForm";
import { RemoveBlockButton } from "@/components/admin/RemoveBlockButton";

export const dynamic = "force-dynamic";

function fmt(d: Date) {
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default async function AdminPage() {
  const [bookings, blockedDates] = await Promise.all([
    prisma.booking.findMany({ orderBy: { startDate: "desc" }, take: 100 }),
    prisma.blockedDate.findMany({ orderBy: { startDate: "desc" }, take: 100 }),
  ]);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-10">
      <h1 className="text-2xl font-semibold text-foreground">Bookings admin</h1>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-medium text-foreground">Bookings</h2>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-muted-bg text-left text-muted">
              <tr>
                <th className="px-4 py-2">Type</th>
                <th className="px-4 py-2">Occasion</th>
                <th className="px-4 py-2">Dates</th>
                <th className="px-4 py-2">Guest</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Price</th>
                <th className="px-4 py-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-2">
                    {b.type}
                    {b.timeSlot ? ` · ${b.timeSlot}` : ""}
                  </td>
                  <td className="px-4 py-2">{b.occasion ?? "—"}</td>
                  <td className="px-4 py-2">{fmt(b.startDate)} → {fmt(b.endDate)}</td>
                  <td className="px-4 py-2">
                    <div>{b.guestName}</div>
                    <div className="text-xs text-muted">{b.guestEmail}</div>
                  </td>
                  <td className="px-4 py-2">
                    <span className="rounded-full bg-muted-bg px-2 py-0.5 text-xs">{b.status}</span>
                  </td>
                  <td className="px-4 py-2">{(b.priceCents / 100).toFixed(2)} {b.currency}</td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      {b.status === "PENDING" && <ConfirmBookingButton bookingId={b.id} />}
                      {(b.status === "PENDING" || b.status === "CONFIRMED") && (
                        <CancelBookingButton bookingId={b.id} />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-muted">No bookings yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-3 text-lg font-medium text-foreground">Blocked dates</h2>
        <p className="mb-4 text-sm text-muted">
          Rows marked AIRBNB_ICAL come from the synced calendar and can only be changed there.
          MANUAL rows are ones added here (e.g. for maintenance) and can be removed.
        </p>
        <ManualBlockForm />
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-muted-bg text-left text-muted">
              <tr>
                <th className="px-4 py-2">Source</th>
                <th className="px-4 py-2">Dates</th>
                <th className="px-4 py-2">Note</th>
                <th className="px-4 py-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {blockedDates.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-2">{b.source}</td>
                  <td className="px-4 py-2">{fmt(b.startDate)} → {fmt(b.endDate)}</td>
                  <td className="px-4 py-2">{b.rawSummary ?? "—"}</td>
                  <td className="px-4 py-2">
                    {b.source === "MANUAL" && <RemoveBlockButton id={b.id} />}
                  </td>
                </tr>
              ))}
              {blockedDates.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-muted">No blocked dates yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
