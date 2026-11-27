"use client";

import Image from "next/image";
import Link from "next/link";
import { galleryImages } from "@/content/gallery";
import { useLocale } from "@/lib/i18n/LanguageContext";

// A representative slice for the homepage strip — the full set lives on /gallery.
const STRIP_IDS = [
  "great-room-overview",
  "kitchen-island",
  "styling-corner",
  "dining-area-wide",
  "living-room-lounge",
  "bedroom-loft-rattan",
  "exterior-deck-dining",
  "bathroom-terracotta",
];

export function HorizontalGallery() {
  const { locale, t } = useLocale();
  const images = STRIP_IDS.map((id) => galleryImages.find((i) => i.id === id)).filter(
    (i): i is NonNullable<typeof i> => Boolean(i),
  );

  return (
    <section id="gallery" className="w-full bg-background py-20">
      <div className="mx-auto mb-8 flex max-w-6xl items-baseline justify-between gap-4 px-6 sm:px-10">
        <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{t.gallery.heading}</h2>
        <Link href="/gallery" className="shrink-0 text-sm font-medium text-accent hover:underline">
          {t.gallery.viewAll}
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:thin] sm:px-10">
        {images.map((image) => (
          <div
            key={image.id}
            className="relative h-64 w-80 shrink-0 overflow-hidden rounded-xl"
          >
            <Image src={image.src} alt={image.alt[locale]} fill sizes="320px" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
