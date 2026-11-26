"use client";

import { useEffect, useMemo, useState } from "react";
import { pricing, priceForBooking } from "@/content/pricing";
import type { BookingType, TimeSlot } from "@/lib/enums";
import { useLocale } from "@/lib/i18n/LanguageContext";

function formatMoney(cents: number) {
  return `${(cents / 100).toFixed(2)} ${pricing.currency}`;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** YYYY-MM-DD for a given year/month(0-indexed)/day — avoids timezone pitfalls
 * by never constructing a Date for comparisons, only for month-grid math. */
function dateStr(year: number, month: number, day: number) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

function addDaysToStr(str: string, days: number) {
  const d = new Date(`${str}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

interface OccupiedRange {
  startStr: string;
  endStr: string; // exclusive
}

interface CalendarCell {
  day: number;
  dateStr: string;
  isPast: boolean;
}

function buildMonthGrid(year: number, month: number, todayStr: string): (CalendarCell | null)[] {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
  const cells: (CalendarCell | null)[] = Array(firstWeekday).fill(null);
  for (let day = 1; day <= daysInMonth; day++) {
    const str = dateStr(year, month, day);
    cells.push({ day, dateStr: str, isPast: str < todayStr });
  }
  return cells;
}

export function BookingForm() {
  const { locale, t } = useLocale();
  const [type, setType] = useState<BookingType>("OVERNIGHT");

  const today = new Date();
  const todayStr = dateStr(today.getFullYear(), today.getMonth(), today.getDate());
  const [cursorYear, setCursorYear] = useState(today.getFullYear());
  const [cursorMonth, setCursorMonth] = useState(today.getMonth());

  const [occupied, setOccupied] = useState<OccupiedRange[]>([]);
  useEffect(() => {
    fetch("/api/availability/calendar")
      .then((r) => r.json())
      .then((data: { occupied: { start: string; end: string }[] }) => {
        setOccupied(data.occupied.map((r) => ({ startStr: r.start.slice(0, 10), endStr: r.end.slice(0, 10) })));
      })
      .catch(() => {});
  }, []);

  function isOccupied(str: string) {
    return occupied.some((r) => str >= r.startStr && str < r.endStr);
  }

  // Overnight: click a start day, then an end day to form a range.
  const [rangeStart, setRangeStart] = useState<string | null>(null);
  const [rangeEnd, setRangeEnd] = useState<string | null>(null);
  // Partial day: a single day.
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [rangeError, setRangeError] = useState<string | null>(null);

  const [occasion, setOccasion] = useState("");
  const [timeSlot, setTimeSlot] = useState<TimeSlot>("FULL_DAY");
  const [numGuests, setNumGuests] = useState(2);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [notes, setNotes] = useState("");

  const [availability, setAvailability] = useState<{ checked: boolean; available: boolean; reason?: string }>({
    checked: false,
    available: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleDayClick(day: CalendarCell) {
    if (day.isPast || isOccupied(day.dateStr)) return;
    setRangeError(null);

    if (type === "WORKSHOP") {
      setSelectedDay((prev) => (prev === day.dateStr ? null : day.dateStr));
      return;
    }

    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(day.dateStr);
      setRangeEnd(null);
      return;
    }
    if (day.dateStr === rangeStart) {
      setRangeStart(null);
      return;
    }
    if (day.dateStr < rangeStart) {
      setRangeStart(day.dateStr);
      return;
    }
    // Walk every night between rangeStart and the clicked checkout day —
    // the stay must be contiguous and fully open.
    let cursor = rangeStart;
    let blocked = false;
    while (cursor < day.dateStr) {
      if (isOccupied(cursor)) {
        blocked = true;
        break;
      }
      cursor = addDaysToStr(cursor, 1);
    }
    if (blocked) {
      setRangeError(t.book.calendar.rangeError);
      return;
    }
    setRangeEnd(day.dateStr);
  }

  const startDate = type === "OVERNIGHT" ? rangeStart : selectedDay;
  const endDate = type === "OVERNIGHT" ? rangeEnd : selectedDay ? addDaysToStr(selectedDay, 1) : null;
  const hasDates = Boolean(startDate && endDate);
  const nights = type === "OVERNIGHT" && rangeStart && rangeEnd ? Math.round(
    (new Date(`${rangeEnd}T00:00:00Z`).getTime() - new Date(`${rangeStart}T00:00:00Z`).getTime()) / 86_400_000,
  ) : null;

  const price = useMemo(() => {
    if (!startDate || !endDate) return null;
    return priceForBooking({
      type,
      startDate: new Date(`${startDate}T00:00:00Z`),
      endDate: new Date(`${endDate}T00:00:00Z`),
      timeSlot: type === "WORKSHOP" ? timeSlot : null,
    });
  }, [type, startDate, endDate, timeSlot]);

  useEffect(() => {
    if (!startDate || !endDate) return;
    const controller = new AbortController();
    const params = new URLSearchParams({
      type,
      startDate,
      endDate,
      ...(type === "WORKSHOP" ? { timeSlot } : {}),
    });
    fetch(`/api/availability?${params}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => setAvailability({ checked: true, available: data.available, reason: data.reason }))
      .catch(() => {});
    return () => controller.abort();
  }, [type, startDate, endDate, timeSlot]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!startDate || !endDate || !availability.available) {
      setError(t.book.errors.chooseAvailableDates);
      return;
    }
    if (!guestName.trim() || !guestEmail.trim()) {
      setError(t.book.errors.nameEmailRequired);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings/create-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          startDate,
          endDate,
          timeSlot: type === "WORKSHOP" ? timeSlot : null,
          occasion: occasion || undefined,
          guestName,
          guestEmail,
          guestPhone: guestPhone || undefined,
          numGuests,
          notes: notes || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? t.book.errors.networkError);
        return;
      }
      setSubmitted(true);
    } catch {
      setError(t.book.errors.networkError);
    } finally {
      setSubmitting(false);
    }
  }

  const maxGuests = type === "OVERNIGHT" ? pricing.overnight.maxGuests : pricing.workshop.maxGuests;
  const unavailableMessage =
    locale === "en" ? (availability.reason ?? t.book.availability.unavailableGeneric) : t.book.availability.unavailableGeneric;

  const monthLabel = new Date(cursorYear, cursorMonth, 1).toLocaleDateString(locale === "nl" ? "nl-NL" : "en-GB", {
    month: "long",
    year: "numeric",
  });

  function goPrevMonth() {
    setCursorMonth((m) => {
      if (m === 0) {
        setCursorYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  }
  function goNextMonth() {
    setCursorMonth((m) => {
      if (m === 11) {
        setCursorYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  }

  const cells = buildMonthGrid(cursorYear, cursorMonth, todayStr);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <h3 className="font-serif text-xl font-medium text-foreground">{t.book.confirmSent.title}</h3>
        <p className="mt-2 text-sm text-muted">{t.book.confirmSent.body}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="mx-auto flex max-w-xs rounded-full border border-border bg-muted-bg p-1">
        {(["OVERNIGHT", "WORKSHOP"] as const).map((typeOption) => (
          <button
            key={typeOption}
            type="button"
            onClick={() => {
              setType(typeOption);
              setRangeError(null);
            }}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition ${
              type === typeOption ? "bg-ink text-white" : "text-muted hover:text-foreground"
            }`}
          >
            {typeOption === "OVERNIGHT" ? t.book.tabs.overnight : t.book.tabs.partial}
          </button>
        ))}
      </div>

      <div className="mx-auto max-w-md">
        <h3 className="text-center font-serif text-xl font-medium text-foreground">
          {type === "OVERNIGHT" ? t.book.calendar.headingOvernight : t.book.calendar.headingPartial}
        </h3>
        <p className="mt-1 text-center text-sm text-muted">{t.book.calendar.subheading}</p>

        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrevMonth}
            aria-label="Previous month"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-muted-bg"
          >
            ‹
          </button>
          <span className="min-w-[140px] text-center text-sm font-semibold capitalize text-foreground">
            {monthLabel}
          </span>
          <button
            type="button"
            onClick={goNextMonth}
            aria-label="Next month"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-muted-bg"
          >
            ›
          </button>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1">
          {t.book.calendar.weekdays.map((wd) => (
            <div key={wd} className="text-center text-xs font-semibold text-muted">
              {wd}
            </div>
          ))}
          {cells.map((cell, i) => {
            if (!cell) return <div key={i} />;
            const occupiedDay = isOccupied(cell.dateStr);
            const selected =
              type === "OVERNIGHT"
                ? cell.dateStr === rangeStart ||
                  cell.dateStr === rangeEnd ||
                  (rangeStart && rangeEnd && cell.dateStr > rangeStart && cell.dateStr < rangeEnd)
                : cell.dateStr === selectedDay;
            const disabled = cell.isPast || occupiedDay;

            return (
              <button
                key={i}
                type="button"
                disabled={disabled}
                onClick={() => handleDayClick(cell)}
                aria-pressed={Boolean(selected)}
                className={`aspect-square rounded-md text-xs transition ${
                  disabled
                    ? "bg-border/60 text-muted line-through"
                    : selected
                      ? "bg-ink font-semibold text-white"
                      : "border border-border bg-card text-foreground hover:border-accent"
                }`}
              >
                {cell.day}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="h-2.5 w-2.5 rounded-sm border border-border bg-card" />
            {t.book.calendar.legend.open}
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-border" />
            {t.book.calendar.legend.booked}
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-ink" />
            {t.book.calendar.legend.selected}
          </span>
        </div>
        {rangeError && <p className="mt-2 text-center text-xs text-accent">{rangeError}</p>}
        <p className="mt-3 text-center text-xs text-muted">
          {type === "OVERNIGHT" ? t.book.calendar.noteOvernight : t.book.calendar.notePartial}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col text-sm text-foreground">
          {t.book.occasion.label}
          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className="mt-1 rounded-md border border-border px-3 py-2"
          >
            <option value="">{t.book.occasion.placeholder}</option>
            {(type === "OVERNIGHT" ? t.book.occasion.overnightOptions : t.book.occasion.partialOptions).map(
              (opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ),
            )}
          </select>
        </label>

        {type === "OVERNIGHT" ? (
          <label className="flex flex-col text-sm text-foreground">
            {t.book.labels.nights}
            <input
              type="text"
              readOnly
              value={nights ? `${nights} ${nights === 1 ? t.book.labels.night : t.book.labels.nightsPlural}` : ""}
              className="mt-1 rounded-md border border-border bg-muted-bg px-3 py-2"
            />
          </label>
        ) : (
          <label className="flex flex-col text-sm text-foreground">
            {t.book.labels.time}
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value as TimeSlot)}
              className="mt-1 rounded-md border border-border px-3 py-2"
            >
              <option value="FULL_DAY">{t.book.timeSlotOptions.fullDay}</option>
              <option value="MORNING">{t.book.timeSlotOptions.morning}</option>
              <option value="AFTERNOON">{t.book.timeSlotOptions.afternoon}</option>
            </select>
          </label>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col text-sm text-foreground">
          {t.book.labels.guests}
          <input
            type="number"
            min={1}
            max={maxGuests}
            value={numGuests}
            onChange={(e) => setNumGuests(Number(e.target.value))}
            className="mt-1 rounded-md border border-border px-3 py-2"
          />
        </label>
        <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4">
          <span className="text-sm text-muted">{t.book.labels.total}</span>
          <span className="text-lg font-semibold text-foreground">
            {price != null ? formatMoney(price) : "—"}
          </span>
        </div>
      </div>

      {hasDates && (
        <p className={`text-sm ${availability.checked && !availability.available ? "text-accent" : "text-muted"}`}>
          {!availability.checked
            ? t.book.availability.checking
            : availability.available
              ? t.book.availability.available
              : unavailableMessage}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col text-sm text-foreground">
          {t.book.labels.fullName}
          <input
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            className="mt-1 rounded-md border border-border px-3 py-2"
          />
        </label>
        <label className="flex flex-col text-sm text-foreground">
          {t.book.labels.email}
          <input
            type="email"
            required
            value={guestEmail}
            onChange={(e) => setGuestEmail(e.target.value)}
            className="mt-1 rounded-md border border-border px-3 py-2"
          />
        </label>
        <label className="flex flex-col text-sm text-foreground">
          {t.book.labels.phoneOptional}
          <input
            type="tel"
            value={guestPhone}
            onChange={(e) => setGuestPhone(e.target.value)}
            className="mt-1 rounded-md border border-border px-3 py-2"
          />
        </label>
        <label className="flex flex-col text-sm text-foreground sm:col-span-2">
          {t.book.labels.notesOptional}
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="mt-1 rounded-md border border-border px-3 py-2"
          />
        </label>
      </div>

      {error && <p className="text-sm text-accent">{error}</p>}

      <button
        type="submit"
        disabled={submitting || !hasDates || !availability.available}
        className="w-full rounded-full bg-ink px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
      >
        {submitting ? t.book.submit.sending : t.book.submit.send}
      </button>
    </form>
  );
}
