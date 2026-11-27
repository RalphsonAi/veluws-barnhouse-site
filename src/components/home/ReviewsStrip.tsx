"use client";

import { reviews } from "@/content/reviews";
import { site } from "@/content/site";
import { useLocale } from "@/lib/i18n/LanguageContext";

export function ReviewsStrip() {
  const { locale, t } = useLocale();

  return (
    <section id="reviews" className="w-full bg-muted-bg px-6 py-20 sm:px-10">
      <div className="mx-auto mb-10 max-w-6xl text-center">
        <h2 className="font-serif text-3xl font-medium text-foreground sm:text-4xl">{t.reviews.heading}</h2>
        <p className="mt-2 text-muted">
          ★ {site.facts.rating.toFixed(2)} · {site.facts.reviewCount} {t.reviews.ratingSuffix}
        </p>
        <p className="mt-1 text-sm text-muted">{t.reviews.scrollHint}</p>
      </div>
      <div className="flex gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:thin] sm:px-10">
        {reviews.map((review, i) => (
          <div
            key={i}
            className="w-64 shrink-0 rounded-xl border border-border bg-card p-5 text-left"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-foreground">{review.guestName}</p>
                <p className="text-xs text-muted">
                  {review.yearsOnAirbnb} {t.reviews.yearsOnAirbnbSuffix}
                </p>
              </div>
              <p className="shrink-0 text-xs text-accent">{"★".repeat(review.rating)}</p>
            </div>
            <p className="mt-3 text-sm text-foreground">&ldquo;{review.quote[locale]}&rdquo;</p>
          </div>
        ))}
      </div>
    </section>
  );
}
