"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GalleryGrid } from "@/components/GalleryGrid";
import { useLocale } from "@/lib/i18n/LanguageContext";

export default function GalleryPage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16 sm:px-10">
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">{t.gallery.heading}</h1>
        <p className="mt-3 max-w-2xl text-muted">{t.gallery.subheading}</p>
        <div className="mt-10">
          <GalleryGrid />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
