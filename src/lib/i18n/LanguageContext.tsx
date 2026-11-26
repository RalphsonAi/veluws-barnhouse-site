"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations, type Locale } from "./translations";

const STORAGE_KEY = "veluws-barnhouse-locale";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (typeof translations)[Locale];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

// Dutch is the site's primary language (this is a Dutch Airbnb) — the server
// and the very first client render both default to "nl". Any stored "en"
// preference is applied right after mount, which can cause one brief flash
// on repeat English-preferring visitors; an explicit scope cut rather than
// adding a cookie-based SSR locale for a placeholder-content MVP.
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("nl");

  useEffect(() => {
    // Deliberately reading localStorage post-mount, not in a lazy useState
    // initializer: the server (and the client's first render, for hydration
    // to match) always renders "nl", and only after hydration do we apply a
    // stored preference. Reading localStorage during render instead would
    // cause a real hydration mismatch, so this synchronous setState-in-effect
    // is the correct pattern here, not the anti-pattern the lint rule assumes.
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (stored === "en" || stored === "nl") setLocaleState(stored);
    } catch {
      // localStorage unavailable (private mode, etc.) — just keep the default.
    }
  }, []);

  function setLocale(next: Locale) {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }

  function toggleLocale() {
    setLocale(locale === "nl" ? "en" : "nl");
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t: translations[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLocale must be used within a LanguageProvider");
  return ctx;
}
