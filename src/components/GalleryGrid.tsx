"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryImages, type GalleryCategory } from "@/content/gallery";
import { useLocale } from "@/lib/i18n/LanguageContext";

const CATEGORY_VALUES: (GalleryCategory | "all")[] = [
  "all",
  "exterior",
  "living",
  "kitchen",
  "dining",
  "bedroom",
  "bathroom",
  "interior",
];

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const { locale, t } = useLocale();
  const images =
    filter === "all" ? galleryImages : galleryImages.filter((i) => i.category === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORY_VALUES.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              filter === value
                ? "bg-ink text-white"
                : "bg-muted-bg text-muted hover:text-foreground"
            }`}
          >
            {t.gallery.categories[value]}
          </button>
        ))}
      </div>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {images.map((image) => (
          <div
            key={image.id}
            className="relative overflow-hidden rounded-xl break-inside-avoid"
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          >
            <Image
              src={image.src}
              alt={image.alt[locale]}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
