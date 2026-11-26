"use client";

import { useLocale } from "@/lib/i18n/LanguageContext";

export function LanguageSwitcher({ variant = "solid" }: { variant?: "solid" | "overlay" }) {
  const { locale, setLocale, t } = useLocale();
  const isOverlay = variant === "overlay";

  const active = isOverlay ? "bg-white text-ink" : "bg-card text-foreground shadow-sm";
  const inactive = isOverlay ? "text-white/70 hover:text-white" : "text-muted hover:text-foreground";

  return (
    <div
      role="group"
      aria-label="Language / Taal"
      className={`flex items-center gap-0.5 rounded-full p-0.5 ${isOverlay ? "bg-white/15" : "bg-muted-bg"}`}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        aria-label={t.common.switchToEnglish}
        className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition ${
          locale === "en" ? active : inactive
        }`}
      >
        <svg width="16" height="12" viewBox="0 0 20 14" aria-hidden className="shrink-0 rounded-[2px]">
          <rect width="20" height="14" fill="#012169" />
          <path d="M0,0 L20,14 M20,0 L0,14" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M0,0 L20,14 M20,0 L0,14" stroke="#C8102E" strokeWidth="1.2" />
          <path d="M10,0 V14 M0,7 H20" stroke="#FFFFFF" strokeWidth="4.6" />
          <path d="M10,0 V14 M0,7 H20" stroke="#C8102E" strokeWidth="2.6" />
        </svg>
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("nl")}
        aria-pressed={locale === "nl"}
        aria-label={t.common.switchToDutch}
        className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition ${
          locale === "nl" ? active : inactive
        }`}
      >
        <svg width="16" height="12" viewBox="0 0 20 14" aria-hidden className="shrink-0 rounded-[2px]">
          <rect width="20" height="14" fill="#21468B" />
          <rect width="20" height="4.67" fill="#AE1C28" />
          <rect y="4.67" width="20" height="4.67" fill="#FFFFFF" />
        </svg>
        NL
      </button>
    </div>
  );
}
