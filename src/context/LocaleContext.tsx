"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Locale, LocalizedText } from "@/data/reliefCatalog";
import { TRANSLATIONS, type UiDictionary } from "@/i18n/translations";

export type FontScale = "sm" | "md" | "lg";

interface LocaleContextValue {
  locale: Locale;
  isRtl: boolean;
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  fontScale: FontScale;
  setFontScale: (s: FontScale) => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  t: UiDictionary;
  lt: (obj: LocalizedText) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [fontScale, setFontScaleState] = useState<FontScale>("md");
  const [highContrast, setHighContrast] = useState(false);

  // Restore non-sensitive UI accessibility preferences only (ZERO PII ever stored in browser storage)
  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem("ehsaas_ui_locale");
      if (savedLocale === "ur" || savedLocale === "en") {
        setLocaleState(savedLocale);
      }
      const savedScale = window.localStorage.getItem("ehsaas_ui_font");
      if (savedScale === "sm" || savedScale === "md" || savedScale === "lg") {
        setFontScaleState(savedScale);
      }
      const savedContrast = window.localStorage.getItem("ehsaas_ui_contrast");
      if (savedContrast === "high") {
        setHighContrast(true);
      }
    } catch {
      // Ignore storage access errors in restricted modes
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === "ur" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem("ehsaas_ui_locale", locale);
    } catch {
      // Ignore
    }
  }, [locale]);

  useEffect(() => {
    document.documentElement.setAttribute("data-font-scale", fontScale);
    try {
      window.localStorage.setItem("ehsaas_ui_font", fontScale);
    } catch {
      // Ignore
    }
  }, [fontScale]);

  useEffect(() => {
    document.documentElement.setAttribute("data-contrast", highContrast ? "high" : "normal");
    try {
      window.localStorage.setItem("ehsaas_ui_contrast", highContrast ? "high" : "normal");
    } catch {
      // Ignore
    }
  }, [highContrast]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      isRtl: locale === "ur",
      setLocale: setLocaleState,
      toggleLocale: () => setLocaleState((prev) => (prev === "en" ? "ur" : "en")),
      fontScale,
      setFontScale: setFontScaleState,
      highContrast,
      toggleHighContrast: () => setHighContrast((prev) => !prev),
      t: TRANSLATIONS[locale],
      lt: (obj: LocalizedText) => obj[locale] || obj.en,
    }),
    [locale, fontScale, highContrast]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}
