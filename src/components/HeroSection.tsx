"use client";

import React, { useMemo, useState } from "react";
import { Search, ArrowRight, ArrowLeft, Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import {
  RELIEF_CATEGORIES,
  RELIEF_PROGRAMS,
  type ReliefProgram,
} from "@/data/reliefCatalog";
import { HeroVideoPlayer } from "./HeroVideoPlayer";

interface HeroSectionProps {
  onSelectCategoryAndSub: (categoryId: string, subOptionId?: string) => void;
  onApplyProgram: (program: ReliefProgram) => void;
}

export function HeroSection({ onSelectCategoryAndSub, onApplyProgram }: HeroSectionProps) {
  const { t, lt, isRtl } = useLocale();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return RELIEF_PROGRAMS.filter((p) => {
      const hay = [
        p.title.en,
        p.title.ur,
        p.organizationName.en,
        p.organizationName.ur,
        p.summary.en,
        p.summary.ur,
        p.benefitSummary.en,
        p.benefitSummary.ur,
        p.subOptionId,
        p.categoryId,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [query]);

  return (
    <section
      id="top"
      className="ehsaas-pattern relative border-b border-[var(--ehsaas-border)] bg-gradient-to-b from-[var(--ehsaas-bg)] via-[var(--ehsaas-bg)] to-[var(--ehsaas-bg-soft)]/70"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-16">
        {/* Start Column — Messaging, Instant Search & CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--ehsaas-emerald)]/25 bg-[var(--ehsaas-emerald-soft)] px-3.5 py-1.5 text-xs font-bold text-[var(--ehsaas-emerald)]">
            <ShieldCheck className="h-4 w-4 text-[var(--ehsaas-gold)]" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[var(--ehsaas-ink)] sm:text-5xl">
            {t.hero.headline}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ehsaas-muted)] sm:text-lg">
            {t.hero.subheadline}
          </p>

          {/* Instant Bilingual Search Box */}
          <div className="relative mt-6">
            <div className="flex items-center rounded-2xl border-2 border-[var(--ehsaas-emerald)]/30 bg-[var(--ehsaas-surface)] px-4 py-2 shadow-sm transition focus-within:border-[var(--ehsaas-emerald)] focus-within:shadow-md">
              <Search className="h-5 w-5 shrink-0 text-[var(--ehsaas-emerald)]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 180)}
                placeholder={t.hero.searchPlaceholder}
                aria-label={t.hero.searchPlaceholder}
                className="w-full bg-transparent px-3 py-2 text-sm text-[var(--ehsaas-ink)] placeholder:text-[var(--ehsaas-muted)]/75 focus:outline-none"
              />
            </div>

            {focused && query.trim().length >= 2 && (
              <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] shadow-xl">
                {searchResults.length === 0 ? (
                  <p className="p-4 text-sm text-[var(--ehsaas-muted)]">{t.hero.searchNoResults}</p>
                ) : (
                  <ul className="divide-y divide-[var(--ehsaas-border)]/70">
                    {searchResults.map((prog) => (
                      <li key={prog.id}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            setQuery("");
                            onSelectCategoryAndSub(prog.categoryId, prog.subOptionId);
                            const el = document.getElementById("relief-explorer");
                            el?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start transition hover:bg-[var(--ehsaas-emerald-soft)]"
                        >
                          <div>
                            <div className="text-sm font-bold text-[var(--ehsaas-ink)]">
                              {lt(prog.title)}
                            </div>
                            <div className="text-xs text-[var(--ehsaas-muted)]">
                              {lt(prog.organizationName)} • {lt(prog.benefitSummary)}
                            </div>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              prog.providerType === "govt"
                                ? "bg-teal-900 text-white"
                                : "bg-amber-100 text-amber-950"
                            }`}
                          >
                            {prog.providerType === "govt"
                              ? t.explorer.card.govtTag
                              : t.explorer.card.ngoTag}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Quick Jump Chips (highlights user's exact Education -> Student Loan & Fee Waiver flow) */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {[
              { cat: "education", sub: "student-loan", label: { en: "Student Loan", ur: "طلبہ قرضہ" } },
              { cat: "education", sub: "fee-waiver", label: { en: "Fee Waiver", ur: "فیس معافی" } },
              { cat: "healthcare", sub: "hospital-surgery", label: { en: "Free Hospital Care", ur: "مفت علاج" } },
              { cat: "food-ration", sub: "monthly-ration", label: { en: "Monthly Ration", ur: "ماہانہ راشن" } },
              { cat: "financial-aid", sub: "cash-stipend", label: { en: "BISP / Cash Aid", ur: "نقد امداد" } },
            ].map((chip) => (
              <button
                key={`${chip.cat}-${chip.sub}`}
                type="button"
                onClick={() => {
                  onSelectCategoryAndSub(chip.cat, chip.sub);
                  document.getElementById("relief-explorer")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-full border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] px-3 py-1 text-xs font-semibold text-[var(--ehsaas-emerald)] transition hover:border-[var(--ehsaas-emerald)] hover:bg-[var(--ehsaas-emerald-soft)]"
              >
                {lt(chip.label)}
              </button>
            ))}
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#relief-explorer"
              className="inline-flex items-center gap-2 rounded-2xl bg-[var(--ehsaas-emerald)] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-950/15 transition hover:bg-[var(--ehsaas-emerald-dark)]"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#eligibility-matcher"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--ehsaas-emerald)]/30 bg-[var(--ehsaas-surface)] px-5 py-3 text-sm font-bold text-[var(--ehsaas-emerald)] transition hover:border-[var(--ehsaas-emerald)] hover:bg-[var(--ehsaas-emerald-soft)]"
            >
              <Sparkles className="h-4 w-4 text-[var(--ehsaas-gold)]" aria-hidden="true" />
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>

          {/* Trust Metrics Row */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-3">
              <div className="ltr-token text-xl font-extrabold text-[var(--ehsaas-emerald)]">
                {RELIEF_PROGRAMS.length}+
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-[var(--ehsaas-muted)]">
                {t.hero.stats.programsLabel}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-3">
              <div className="ltr-token text-xl font-extrabold text-[var(--ehsaas-emerald)]">
                {RELIEF_CATEGORIES.length}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-[var(--ehsaas-muted)]">
                {t.hero.stats.categoriesLabel}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-3">
              <div className="ltr-token text-xl font-extrabold text-[var(--ehsaas-gold)]">
                PKR 0
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-[var(--ehsaas-muted)]">
                {t.hero.stats.feeLabel}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-3">
              <div className="ltr-token flex items-center gap-1 text-lg font-extrabold text-[var(--ehsaas-emerald)]">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                AES-256
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-[var(--ehsaas-muted)]">
                {t.hero.stats.securityLabel}
              </div>
            </div>
          </div>
        </div>

        {/* End Column — Embedded 16-Second Studio Video */}
        <div className="lg:col-span-6">
          <HeroVideoPlayer />
          <p className="mt-3 text-center text-xs font-medium text-[var(--ehsaas-muted)]">
            {t.hero.videoTitle}
          </p>
        </div>
      </div>

      {/* Unused prop guard for fast direct apply if triggered from future quick cards */}
      <span className="sr-only">{typeof onApplyProgram === "function" ? "" : ""}</span>
    </section>
  );
}
