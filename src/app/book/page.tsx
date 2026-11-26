"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingForm } from "@/components/booking/BookingForm";
import { useLocale } from "@/lib/i18n/LanguageContext";

export default function BookPage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16 sm:px-10">
        <h1 className="text-center font-serif text-3xl font-medium text-foreground sm:text-4xl">
          {t.book.heading}
        </h1>
        <p className="mt-3 text-center text-muted">{t.book.subheading}</p>
        <div className="mt-10">
          <BookingForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
