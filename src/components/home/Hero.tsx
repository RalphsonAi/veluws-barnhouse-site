"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { heroImage } from "@/content/gallery";
import { site } from "@/content/site";
import { useLocale } from "@/lib/i18n/LanguageContext";

export function Hero() {
  const { locale, t } = useLocale();

  return (
    <section className="relative flex min-h-[85vh] items-end overflow-hidden">
      <SiteHeader variant="overlay" />
      <Image
        src={heroImage.src}
        alt={heroImage.alt[locale]}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
      <div className="relative z-10 flex w-full flex-col gap-6 px-6 pb-16 sm:px-10 sm:pb-24">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/90">{site.location[locale]}</p>
        <h1 className="max-w-3xl whitespace-pre-line font-serif text-3xl font-medium leading-[1.1] text-white sm:text-5xl">
          {t.home.hero.headline}
        </h1>
        <p className="max-w-xl text-sm text-white/80">{t.home.hero.body}</p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/book"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-ink hover:bg-white/90"
          >
            {t.home.hero.cta}
            <span aria-hidden>↗</span>
          </Link>
          <a
            href={site.airbnbUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/65 px-6 py-3 text-sm font-medium text-white hover:bg-white/10"
          >
            {t.home.hero.ctaSecondary}
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
