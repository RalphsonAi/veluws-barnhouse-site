"use client";

import { useState } from "react";
import { useLocale } from "@/lib/i18n/LanguageContext";

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  const { t } = useLocale();

  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-20 sm:px-10">
      <h2 className="mb-8 text-center text-3xl font-semibold text-foreground sm:text-4xl">
        {t.home.faq.heading}
      </h2>
      <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
        {t.home.faq.items.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div key={faq.q} className="bg-card">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-foreground">{faq.q}</span>
                <span aria-hidden className="shrink-0 text-xl text-muted">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <p className="px-6 pb-5 text-sm text-muted">{faq.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
