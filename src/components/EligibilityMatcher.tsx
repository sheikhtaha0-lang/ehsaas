"use client";

import React, { useMemo, useState } from "react";
import { Sparkles, CheckCircle2, RotateCcw, ArrowRight, ArrowLeft } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import {
  RELIEF_PROGRAMS,
  type CitizenProfile,
  type ReliefProgram,
} from "@/data/reliefCatalog";
import { PROVINCES } from "@/lib/security/validation";

interface EligibilityMatcherProps {
  onApplyProgram: (program: ReliefProgram) => void;
}

export function EligibilityMatcher({ onApplyProgram }: EligibilityMatcherProps) {
  const { t, lt, isRtl } = useLocale();
  const [province, setProvince] = useState<string>("Punjab");
  const [income, setIncome] = useState<number>(65000);
  const [profile, setProfile] = useState<CitizenProfile>("student");
  const [need, setNeed] = useState<string>("education");
  const [showResults, setShowResults] = useState(false);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const recommendations = useMemo(() => {
    if (!showResults) return [];
    const scored = RELIEF_PROGRAMS.map((prog) => {
      let score = 0;
      const provinceOk =
        prog.provinces.includes("All Pakistan") || prog.provinces.includes(province);
      if (!provinceOk) return { prog, score: -1 };

      if (need !== "any") {
        if (prog.categoryId === need) score += 45;
        else return { prog, score: -1 };
      } else {
        score += 15;
      }

      if (prog.targetProfiles.includes(profile)) score += 35;
      if (income <= prog.maxIncomePkr) score += 20;
      else if (income <= prog.maxIncomePkr * 1.35) score += 8;

      return { prog, score };
    })
      .filter((item) => item.score >= 30)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);

    return scored;
  }, [showResults, province, income, profile, need]);

  return (
    <section
      id="eligibility-matcher"
      className="border-y border-[var(--ehsaas-border)] bg-[var(--ehsaas-emerald-dark)] py-14 text-stone-100 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.matcher.eyebrow}</span>
          </div>
          <h2 className="font-display mt-3 text-2xl font-bold text-white sm:text-4xl">
            {t.matcher.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-stone-300 sm:text-base">
            {t.matcher.subtitle}
          </p>
        </div>

        {/* 4-Question Interactive Form */}
        <div className="mt-8 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-md">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-bold text-amber-200">{t.matcher.q1}</label>
              <select
                value={province}
                onChange={(e) => {
                  setProvince(e.target.value);
                  setShowResults(false);
                }}
                className="mt-2 w-full rounded-xl border border-white/20 bg-emerald-950/90 px-3.5 py-3 text-sm font-semibold text-white"
              >
                {PROVINCES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-amber-200">{t.matcher.q2}</label>
              <select
                value={income}
                onChange={(e) => {
                  setIncome(Number(e.target.value));
                  setShowResults(false);
                }}
                className="mt-2 w-full rounded-xl border border-white/20 bg-emerald-950/90 px-3.5 py-3 text-sm font-semibold text-white"
              >
                {t.matcher.incomeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-amber-200">{t.matcher.q3}</label>
              <select
                value={profile}
                onChange={(e) => {
                  setProfile(e.target.value as CitizenProfile);
                  setShowResults(false);
                }}
                className="mt-2 w-full rounded-xl border border-white/20 bg-emerald-950/90 px-3.5 py-3 text-sm font-semibold text-white"
              >
                {t.matcher.profileOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-amber-200">{t.matcher.q4}</label>
              <select
                value={need}
                onChange={(e) => {
                  setNeed(e.target.value);
                  setShowResults(false);
                }}
                className="mt-2 w-full rounded-xl border border-white/20 bg-emerald-950/90 px-3.5 py-3 text-sm font-semibold text-white"
              >
                {t.matcher.needOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowResults(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3 text-sm font-extrabold text-emerald-950 shadow-md transition hover:bg-amber-300"
            >
              <Sparkles className="h-4 w-4" />
              <span>{t.matcher.findBtn}</span>
            </button>

            {showResults && (
              <button
                type="button"
                onClick={() => setShowResults(false)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-white/25 px-4 py-3 text-xs font-bold text-stone-200 hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t.matcher.resetBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Ranked Matching Results */}
        {showResults && (
          <div className="mt-8">
            <h3 className="text-lg font-bold text-amber-200">
              {t.matcher.resultsTitle} ({recommendations.length})
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {recommendations.map(({ prog }) => (
                <div
                  key={prog.id}
                  className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[var(--ehsaas-surface)] p-5 text-[var(--ehsaas-ink)] shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          prog.providerType === "govt"
                            ? "bg-teal-900 text-white"
                            : "bg-amber-100 text-amber-950"
                        }`}
                      >
                        {lt(prog.verificationBadge)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.matcher.matchScore}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-bold text-[var(--ehsaas-ink)]">
                      {lt(prog.title)}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-[var(--ehsaas-emerald)]">
                      {lt(prog.organizationName)}
                    </p>
                    <p className="mt-2.5 rounded-xl bg-[var(--ehsaas-emerald-soft)] px-3 py-2 text-xs font-bold text-[var(--ehsaas-ink)]">
                      {lt(prog.benefitSummary)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onApplyProgram(prog)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--ehsaas-emerald)] px-4 py-2.5 text-xs font-bold text-white hover:bg-[var(--ehsaas-emerald-dark)]"
                  >
                    <span>{t.matcher.applyDirect}</span>
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
