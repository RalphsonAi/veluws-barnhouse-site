"use client";

import Image from "next/image";
import Link from "next/link";
import { featureGridImages } from "@/content/gallery";
import { site } from "@/content/site";
import { useLocale } from "@/lib/i18n/LanguageContext";

export function FeatureGrid() {
  const { locale, t } = useLocale();
  const captions = t.home.featureGrid.captions;

  return (
    <section id="options" className="mx-auto w-full max-w-[76.25rem] px-6 py-16 sm:px-8">
      <div className="mb-10 text-center">
        <h2 className="font-serif text-[1.875rem] font-medium text-foreground">
          {t.home.featureGrid.heading}
        </h2>
        <p className="mt-2 text-sm text-muted">{t.home.featureGrid.subheading}</p>
      </div>
      <div className="grid gap-7 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
        {featureGridImages.map((image, i) => {
          const isLast = i === featureGridImages.length - 1;
          return (
            <div
              key={image.id}
              className="flex flex-col overflow-hidden rounded-[1.25rem] bg-card shadow-[0_1px_3px_rgba(38,32,25,0.06)]"
            >
              <div className="relative h-[190px] w-full">
                <Image
                  src={image.src}
                  alt={image.alt[locale]}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 px-8 pb-8 pt-7">
                <h3 className="font-serif text-[1.375rem] font-medium text-foreground">{captions[i].title}</h3>
                <p className="text-sm leading-relaxed text-muted">{captions[i].body}</p>
                <ul className="flex flex-col gap-2 text-sm text-foreground">
                  {captions[i].bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {isLast ? (
                  <a
                    href={site.airbnbUrl}
                    target="_blank"
                    rel="noopener"
                    className="mt-auto border-t border-border pt-3.5 text-[0.8125rem] font-semibold text-accent"
                  >
                    {t.common.viewOnAirbnb} →
                  </a>
                ) : (
                  <Link
                    href="#request"
                    className="mt-auto border-t border-border pt-3.5 text-[0.8125rem] font-semibold text-accent"
                  >
                    {t.home.featureGrid.ctaLabel}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
