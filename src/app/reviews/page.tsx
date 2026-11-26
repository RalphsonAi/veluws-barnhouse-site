"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { reviews } from "@/content/reviews";
import { site } from "@/content/site";
import { useLocale } from "@/lib/i18n/LanguageContext";

export default function ReviewsPage() {
  const { locale, t } = useLocale();

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-16 sm:px-10">
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">{t.reviews.heading}</h1>
        <p className="mt-2 text-muted">
          ★ {site.facts.rating.toFixed(2)} · {site.facts.reviewCount} {t.reviews.ratingSuffix}
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {reviews.map((review, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-6">
              <p className="text-sm text-accent">{"★".repeat(review.rating)}</p>
              <p className="mt-2 text-foreground">&ldquo;{review.quote[locale]}&rdquo;</p>
              <p className="mt-3 text-sm text-muted">
                {review.guestName} · {review.yearsOnAirbnb} {t.reviews.yearsOnAirbnbSuffix}
              </p>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
