"use client";

import Image from "next/image";
import Link from "next/link";
import { featureGridImages } from "@/content/gallery";
import { useLocale } from "@/lib/i18n/LanguageContext";

export function FeatureGrid() {
  const { locale, t } = useLocale();
  const captions = t.home.featureGrid.captions;

  return (
    <section id="options" className="mx-auto w-full max-w-[100rem] px-6 py-24 sm:px-10 lg:px-16">
      <div className="mb-12 max-w-3xl">
        <h2 className="font-serif text-4xl font-medium text-foreground sm:text-5xl">
          {t.home.featureGrid.heading}
        </h2>
        <p className="mt-4 text-lg text-muted">{t.home.featureGrid.subheading}</p>
      </div>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
        {featureGridImages.map((image, i) => (
          <div key={image.id} className="flex flex-col">
            <p className="mb-3 text-xl font-medium text-foreground">{captions[i].title}</p>
            <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={image.src}
                alt={image.alt[locale]}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-muted">{captions[i].body}</p>
            <ul className="mt-4 flex flex-col gap-1.5 text-sm text-foreground">
              {captions[i].bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <Link
              href="#request"
              className="mt-4 border-t border-border pt-3 text-sm font-medium text-accent hover:underline"
            >
              {t.home.featureGrid.ctaLabel}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
