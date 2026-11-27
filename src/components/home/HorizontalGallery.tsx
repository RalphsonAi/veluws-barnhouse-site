"use client";

import Image from "next/image";
import Link from "next/link";
import { galleryImages } from "@/content/gallery";
import { useLocale } from "@/lib/i18n/LanguageContext";

// Three scroll-snap "pages" — a representative slice for the homepage strip,
// the full set lives on /gallery.
const GROUPS = [
  ["great-room-overview", "kitchen-coffee-corner", "styling-corner", "living-shelf-detail", "hallway-barn-door"],
  ["kitchen-island", "kitchen-styling", "bedroom-double", "bathroom-vanity", "exterior-deck-wide"],
  ["living-room-birdseye", "loft-ladder", "exterior-deck-dining"],
] as const;

function findImage(id: string) {
  return galleryImages.find((image) => image.id === id);
}

export function HorizontalGallery() {
  const { locale, t } = useLocale();

  return (
    <section id="gallery" className="w-full bg-white py-20">
      <div className="mx-auto mb-2 flex max-w-6xl items-baseline justify-center gap-3 px-6 sm:px-10">
        <h2 className="font-serif text-[1.875rem] font-medium text-foreground">{t.gallery.heading}</h2>
      </div>
      <p className="mb-10 text-center text-sm text-muted">{t.gallery.scrollHint}</p>

      <div className="flex gap-4 overflow-x-auto px-8 pb-3 [scrollbar-width:thin] [scroll-snap-type:x_mandatory]">
        {GROUPS.map((groupIds, groupIndex) => {
          const images = groupIds.map(findImage).filter((i): i is NonNullable<typeof i> => Boolean(i));
          const isLastGroup = groupIndex === GROUPS.length - 1;

          return (
            <div
              key={groupIndex}
              className="grid shrink-0 grid-cols-3 gap-4 [scroll-snap-align:start]"
              style={{ width: `min(90vw, ${isLastGroup ? 700 : 1100}px)` }}
            >
              {images.map((image, i) => {
                const isWide = i === 0;
                const isFullSpan = isLastGroup && i === images.length - 1 && i > 1;
                return (
                  <div
                    key={image.id}
                    className="relative overflow-hidden rounded-2xl"
                    style={{
                      height: i < 2 ? 260 : 220,
                      gridColumn: isFullSpan ? "span 3" : isWide ? "span 2" : undefined,
                    }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt[locale]}
                      fill
                      sizes="(min-width: 640px) 45vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <Link href="/gallery" className="text-sm font-medium text-accent hover:underline">
          {t.gallery.viewAll}
        </Link>
      </div>
    </section>
  );
}
