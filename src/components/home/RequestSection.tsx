"use client";

import { BookingForm } from "@/components/booking/BookingForm";
import { useLocale } from "@/lib/i18n/LanguageContext";

export function RequestSection() {
  const { t } = useLocale();

  return (
    <section id="request" className="w-full bg-muted-bg px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-medium text-foreground sm:text-4xl">{t.book.heading}</h2>
          <p className="mt-3 text-muted">{t.book.subheading}</p>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
