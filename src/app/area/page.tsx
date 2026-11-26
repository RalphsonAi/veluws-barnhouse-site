"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { areaIntro, pointsOfInterest } from "@/content/area";
import { useLocale } from "@/lib/i18n/LanguageContext";

export default function AreaPage() {
  const { locale } = useLocale();

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-16 sm:px-10">
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">
          {areaIntro.heading[locale]}
        </h1>
        <p className="mt-4 max-w-2xl text-muted">{areaIntro.body[locale]}</p>

        <div className="mt-12 space-y-4">
          {pointsOfInterest.map((poi) => (
            <div
              key={poi.name[locale]}
              className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-5"
            >
              <div>
                <p className="font-medium text-foreground">{poi.name[locale]}</p>
                <p className="mt-1 text-sm text-muted">{poi.description[locale]}</p>
              </div>
              <span className="shrink-0 rounded-full bg-muted-bg px-3 py-1 text-xs text-muted">
                {poi.distanceKm} km
              </span>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
