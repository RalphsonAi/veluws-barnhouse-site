"use client";

import { useLocale } from "@/lib/i18n/LanguageContext";

export function HowItWorks() {
  const { t } = useLocale();

  return (
    <section id="availability" className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10">
      <h2 className="mb-12 text-center font-serif text-3xl font-medium text-foreground sm:text-4xl">
        {t.home.howItWorks.heading}
      </h2>
      <div className="grid gap-10 sm:grid-cols-3">
        {t.home.howItWorks.steps.map((step, i) => (
          <div key={step.title} className="flex flex-col items-start gap-3 sm:items-center sm:text-center">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
              {i + 1}
            </div>
            <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
            <p className="text-sm text-muted">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
