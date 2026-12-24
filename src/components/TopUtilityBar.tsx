"use client";

import React from "react";
import { ShieldCheck, Contrast, Languages } from "lucide-react";
import { useLocale, type FontScale } from "@/context/LocaleContext";

export function TopUtilityBar() {
  const { locale, setLocale, fontScale, setFontScale, highContrast, toggleHighContrast, t } =
    useLocale();

  const scales: { id: FontScale; label: string }[] = [
    { id: "sm", label: "A-" },
    { id: "md", label: "A" },
    { id: "lg", label: "A+" },
  ];

  return (
    <div
      className="no-print border-b border-emerald-900/20 bg-[var(--ehsaas-emerald-dark)] text-stone-100"
      role="region"
      aria-label="Anti-scam notice and accessibility controls"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
        {/* Anti-Scam Zero-Fee Notice */}
        <div className="flex items-center gap-2 text-amber-100/95">
          <ShieldCheck className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          <span className="leading-snug">{t.antiScamBanner}</span>
        </div>

        {/* Accessibility & Bilingual Switcher */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Font Scale */}
          <div
            className="flex items-center rounded-full border border-white/20 bg-white/10 p-0.5"
            role="group"
            aria-label={t.fontScaleLabel}
          >
            {scales.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setFontScale(s.id)}
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold transition ${
                  fontScale === s.id
                    ? "bg-amber-400 text-emerald-950"
                    : "text-stone-200 hover:bg-white/10"
                }`}
                aria-pressed={fontScale === s.id}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* High Contrast */}
          <button
            type="button"
            onClick={toggleHighContrast}
            aria-pressed={highContrast}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
              highContrast
                ? "border-amber-300 bg-amber-400 text-black"
                : "border-white/25 bg-white/10 text-stone-100 hover:bg-white/20"
            }`}
          >
            <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{highContrast ? t.highContrastOn : t.contrastLabel}</span>
          </button>

          {/* Prominent English | اردو Switcher */}
          <div
            className="inline-flex items-center rounded-full border border-amber-400/50 bg-emerald-950/70 p-0.5 shadow-sm"
            role="group"
            aria-label="Language selection"
          >
            <Languages className="mx-1.5 h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition ${
                locale === "en"
                  ? "bg-white text-emerald-950 shadow-sm"
                  : "text-stone-200 hover:text-white"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLocale("ur")}
              aria-pressed={locale === "ur"}
              className={`rounded-full px-3 py-0.5 text-xs font-semibold transition ${
                locale === "ur"
                  ? "bg-amber-400 text-emerald-950 shadow-sm"
                  : "text-stone-200 hover:text-white"
              }`}
            >
              اردو
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
