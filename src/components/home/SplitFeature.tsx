"use client";

import Image from "next/image";
import { splitFeatureImage } from "@/content/gallery";
import { useLocale } from "@/lib/i18n/LanguageContext";

export function SplitFeature() {
  const { locale, t } = useLocale();

  return (
    <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 className="font-serif text-3xl font-medium text-foreground sm:text-4xl">
          {t.home.splitFeature.heading}
        </h2>
        <div className="mt-8 divide-y divide-border">
          {t.home.splitFeature.items.map((item) => (
            <div key={item.title} className="py-5 first:pt-0">
              <p className="font-medium text-foreground">{item.title}</p>
              <p className="mt-1 text-sm italic text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
        <Image
          src={splitFeatureImage.src}
          alt={splitFeatureImage.alt[locale]}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
