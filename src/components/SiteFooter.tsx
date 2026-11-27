"use client";

import Link from "next/link";
import { site } from "@/content/site";
import { useLocale } from "@/lib/i18n/LanguageContext";

export function SiteFooter() {
  const { locale, t } = useLocale();

  return (
    <footer className="border-t border-border bg-muted-bg px-6 py-10 text-sm text-muted sm:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-foreground">{site.name}</p>
            <p>{site.location[locale]}</p>
          </div>
          <nav className="flex flex-wrap gap-6">
            <Link href="/#options" className="hover:text-foreground">{t.common.nav.whatWeHost}</Link>
            <Link href="/#gallery" className="hover:text-foreground">{t.gallery.heading}</Link>
            <Link href="/#availability" className="hover:text-foreground">{t.common.nav.availability}</Link>
            <Link href="/#reviews" className="hover:text-foreground">{t.common.nav.reviews}</Link>
            <Link href="/#request" className="hover:text-foreground">{t.common.bookNow}</Link>
            <a href={site.airbnbUrl} target="_blank" rel="noopener" className="hover:text-foreground">
              {t.common.viewOnAirbnb}
            </a>
          </nav>
        </div>
        <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.contactEmail}</p>
          <div className="flex gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-background"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-background"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M15 8h-2a2 2 0 0 0-2 2v10M9 13h6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
