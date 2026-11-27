"use client";

import Link from "next/link";
import { site } from "@/content/site";
import { useLocale } from "@/lib/i18n/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function SiteHeader({ variant = "solid" }: { variant?: "solid" | "overlay" }) {
  const { t } = useLocale();
  const isOverlay = variant === "overlay";

  const navLinks = [
    { href: "/#options", label: t.common.nav.whatWeHost },
    { href: "/#request", label: t.common.nav.pricing },
    { href: "/#availability", label: t.common.nav.availability },
    { href: "/#reviews", label: t.common.nav.reviews },
  ];

  return (
    <header
      className={
        isOverlay
          ? "absolute inset-x-0 top-0 z-20 flex items-center justify-between border-b border-white/10 bg-black/10 px-6 py-6 backdrop-blur-sm sm:px-10"
          : "sticky top-0 z-20 flex items-center justify-between border-b border-border bg-background/90 px-6 py-5 backdrop-blur sm:px-10"
      }
    >
      <Link
        href="/"
        className={`font-serif text-lg font-semibold tracking-tight ${isOverlay ? "text-white [text-shadow:0_1px_4px_rgb(0_0_0_/_50%)]" : "text-foreground"}`}
      >
        {site.name}
      </Link>
      <nav
        className={`hidden items-center gap-8 text-sm font-medium md:flex ${isOverlay ? "text-white [text-shadow:0_1px_4px_rgb(0_0_0_/_50%)]" : "text-foreground/80"}`}
      >
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className={isOverlay ? "hover:text-white/80" : "hover:text-foreground"}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <Link
          href="/#request"
          className={
            isOverlay
              ? "inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink hover:bg-white/90"
              : "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground hover:opacity-90"
          }
        >
          {t.common.bookNow}
        </Link>
        <LanguageSwitcher variant={variant} />
      </div>
    </header>
  );
}
