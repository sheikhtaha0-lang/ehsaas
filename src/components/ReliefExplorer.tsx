"use client";

import React, { useMemo, useState } from "react";
import {
  GraduationCap,
  HeartPulse,
  Wheat,
  Landmark,
  Home,
  ShieldAlert,
  Users,
  Accessibility,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  BadgeCheck,
  ExternalLink,
  Volume2,
  VolumeX,
  Scale,
  X,
  Phone,
  FileCheck2,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import {
  RELIEF_CATEGORIES,
  RELIEF_PROGRAMS,
  getProgramsByCategory,
  getProgramsBySubOption,
  type ReliefCategory,
  type ReliefProgram,
} from "@/data/reliefCatalog";
import { PROVINCES } from "@/lib/security/validation";

const CATEGORY_ICONS: Record<ReliefCategory["iconName"], React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  HeartPulse,
  Wheat,
  Landmark,
  Home,
  ShieldAlert,
  Users,
  Accessibility,
};

interface ReliefExplorerProps {
  selectedCategoryId: string | null;
  selectedSubOptionId: string | null;
  selectedOrgFilterId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  onSelectSubOption: (subOptionId: string | null) => void;
  onClearOrgFilter: () => void;
  onApplyProgram: (program: ReliefProgram) => void;
}

export function ReliefExplorer({
  selectedCategoryId,
  selectedSubOptionId,
  selectedOrgFilterId,
  onSelectCategory,
  onSelectSubOption,
  onClearOrgFilter,
  onApplyProgram,
}: ReliefExplorerProps) {
  const { locale, isRtl, t, lt } = useLocale();
  const [providerFilter, setProviderFilter] = useState<"all" | "govt" | "ngo">("all");
  const [provinceFilter, setProvinceFilter] = useState<string>("all");
  const [freeOnly, setFreeOnly] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const activeCategory = useMemo(
    () => RELIEF_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? null,
    [selectedCategoryId]
  );

  const activeSubOption = useMemo(
    () => activeCategory?.subOptions.find((s) => s.id === selectedSubOptionId) ?? null,
    [activeCategory, selectedSubOptionId]
  );

  // Determine current active step for progress indicator
  const currentStep = selectedOrgFilterId
    ? 3
    : !activeCategory
      ? 1
      : !activeSubOption
        ? 2
        : 3;

  const matchedPrograms = useMemo(() => {
    let list: ReliefProgram[] = [];
    if (selectedOrgFilterId) {
      list = RELIEF_PROGRAMS.filter((p) => p.orgId === selectedOrgFilterId);
    } else if (activeCategory && activeSubOption) {
      list = getProgramsBySubOption(activeCategory.id, activeSubOption.id);
    } else if (activeCategory) {
      list = getProgramsByCategory(activeCategory.id);
    } else {
      return [];
    }

    return list.filter((p) => {
      if (providerFilter !== "all" && p.providerType !== providerFilter) return false;
      if (
        provinceFilter !== "all" &&
        !p.provinces.includes("All Pakistan") &&
        !p.provinces.includes(provinceFilter)
      ) {
        return false;
      }
      if (freeOnly && !p.isZeroInterestOrFree) return false;
      return true;
    });
  }, [activeCategory, activeSubOption, selectedOrgFilterId, providerFilter, provinceFilter, freeOnly]);

  const comparePrograms = useMemo(
    () => RELIEF_PROGRAMS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const speakText = (id: string, text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (speakingId === id) {
      setSpeakingId(null);
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = locale === "ur" ? "ur-PK" : "en-US";
    utter.rate = 0.95;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utter);
  };

  const statusBadge = (status: ReliefProgram["status"]) => {
    if (status === "open") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          {t.explorer.card.openStatus}
        </span>
      );
    }
    if (status === "rolling") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-900">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-600" />
          {t.explorer.card.rollingStatus}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-950">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
        {t.explorer.card.seasonalStatus}
      </span>
    );
  };

  return (
    <section id="relief-explorer" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      {/* Section Header */}
      <div className="max-w-3xl">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--ehsaas-gold)]">
          {t.explorer.sectionEyebrow}
        </p>
        <h2 className="font-display mt-2 text-2xl font-bold text-[var(--ehsaas-ink)] sm:text-4xl">
          {t.explorer.sectionTitle}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ehsaas-muted)] sm:text-base">
          {t.explorer.sectionDesc}
        </p>
      </div>

      {/* Interactive 4-Step Visual Progress Stepper */}
      <div
        className="mt-8 grid grid-cols-2 gap-2.5 rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-3 shadow-sm sm:grid-cols-4"
        role="navigation"
        aria-label="Relief discovery steps"
      >
        {t.explorer.steps.map((label, idx) => {
          const stepNum = idx + 1;
          const isCompleted = currentStep > stepNum;
          const isActive = currentStep === stepNum;
          const clickable = stepNum === 1 || (stepNum === 2 && Boolean(activeCategory));

          return (
            <button
              key={label}
              type="button"
              disabled={!clickable}
              onClick={() => {
                if (stepNum === 1) {
                  onClearOrgFilter();
                  onSelectSubOption(null);
                  onSelectCategory(null);
                } else if (stepNum === 2 && activeCategory) {
                  onClearOrgFilter();
                  onSelectSubOption(null);
                }
              }}
              className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-start text-xs font-bold transition sm:text-sm ${
                isActive
                  ? "bg-[var(--ehsaas-emerald)] text-white shadow-sm"
                  : isCompleted
                    ? "bg-[var(--ehsaas-emerald-soft)] text-[var(--ehsaas-emerald)] hover:bg-emerald-100"
                    : "bg-[var(--ehsaas-bg-soft)]/70 text-[var(--ehsaas-muted)]"
              } ${clickable ? "cursor-pointer" : "cursor-default"}`}
            >
              <span>{label}</span>
              {isCompleted && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {/* Organization Filter Banner (when clicked from Verified Organizations Directory) */}
      {selectedOrgFilterId && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--ehsaas-emerald)]/30 bg-[var(--ehsaas-emerald-soft)] px-4 py-3">
          <div className="text-sm font-bold text-[var(--ehsaas-emerald)]">
            {locale === "ur"
              ? "منتخب شدہ ادارے کی تمام امدادی اسکیمیں دکھائی جا رہی ہیں"
              : "Showing all verified relief schemes for the selected organization"}
          </div>
          <button
            type="button"
            onClick={onClearOrgFilter}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ehsaas-emerald)] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[var(--ehsaas-emerald-dark)]"
          >
            <BackArrow className="h-3.5 w-3.5" />
            <span>{t.explorer.changeCategory}</span>
          </button>
        </div>
      )}

      {/* ==================== STEP 1: RELIEF CATEGORIES ==================== */}
      {!selectedOrgFilterId && !activeCategory && (
        <div className="mt-8">
          <h3 className="text-lg font-bold text-[var(--ehsaas-ink)]">{t.explorer.step1Heading}</h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RELIEF_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.iconName];
              const count = getProgramsByCategory(cat.id).length;
              const isSpeaking = speakingId === `cat-${cat.id}`;

              return (
                <div
                  key={cat.id}
                  className="group relative flex flex-col justify-between rounded-3xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--ehsaas-emerald)] hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm"
                        style={{ backgroundColor: cat.accent }}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          speakText(`cat-${cat.id}`, `${lt(cat.name)}. ${lt(cat.shortDesc)}`)
                        }
                        aria-label={`${t.explorer.listenBtn}: ${lt(cat.name)}`}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                          isSpeaking
                            ? "border-[var(--ehsaas-emerald)] bg-[var(--ehsaas-emerald)] text-white"
                            : "border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] text-[var(--ehsaas-muted)] hover:border-[var(--ehsaas-emerald)] hover:text-[var(--ehsaas-emerald)]"
                        }`}
                      >
                        {isSpeaking ? (
                          <VolumeX className="h-3.5 w-3.5" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                        <span>{isSpeaking ? t.explorer.stopListenBtn : t.explorer.listenBtn}</span>
                      </button>
                    </div>

                    <h4 className="mt-4 text-lg font-bold text-[var(--ehsaas-ink)] group-hover:text-[var(--ehsaas-emerald)]">
                      {lt(cat.name)}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ehsaas-muted)]">
                      {lt(cat.shortDesc)}
                    </p>

                    {/* Preview Sub-Option Pills */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {cat.subOptions.slice(0, 3).map((sub) => (
                        <span
                          key={sub.id}
                          className="rounded-lg bg-[var(--ehsaas-bg-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--ehsaas-ink)]/85"
                        >
                          {lt(sub.name)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onSelectSubOption(null);
                    }}
                    className="mt-5 flex w-full items-center justify-between rounded-2xl bg-[var(--ehsaas-emerald-soft)] px-4 py-2.5 text-xs font-bold text-[var(--ehsaas-emerald)] transition group-hover:bg-[var(--ehsaas-emerald)] group-hover:text-white"
                  >
                    <span>
                      <span className="ltr-token">{count}</span> {t.explorer.programsCount} •{" "}
                      <span className="ltr-token">{cat.subOptions.length}</span>{" "}
                      {t.explorer.subOptionsCount}
                    </span>
                    <ForwardArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== STEP 2: SUB-OPTIONS DRILLDOWN ==================== */}
      {!selectedOrgFilterId && activeCategory && !activeSubOption && (
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ehsaas-emerald-soft)] px-3 py-1 text-xs font-bold text-[var(--ehsaas-emerald)]">
                {lt(activeCategory.name)}
              </span>
              <h3 className="mt-2 text-xl font-bold text-[var(--ehsaas-ink)]">
                {t.explorer.step2Heading}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectCategory(null);
                onSelectSubOption(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] px-4 py-2 text-xs font-bold text-[var(--ehsaas-ink)] transition hover:border-[var(--ehsaas-emerald)] hover:text-[var(--ehsaas-emerald)]"
            >
              <BackArrow className="h-4 w-4" />
              <span>{t.explorer.changeCategory}</span>
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {activeCategory.subOptions.map((sub) => {
              const programs = getProgramsBySubOption(activeCategory.id, sub.id);
              const govtCount = programs.filter((p) => p.providerType === "govt").length;
              const ngoCount = programs.filter((p) => p.providerType === "ngo").length;

              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onSelectSubOption(sub.id)}
                  className="group flex flex-col justify-between rounded-3xl border-2 border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-6 text-start shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--ehsaas-emerald)] hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-lg font-bold text-[var(--ehsaas-ink)] group-hover:text-[var(--ehsaas-emerald)]">
                        {lt(sub.name)}
                      </h4>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--ehsaas-emerald-soft)] text-[var(--ehsaas-emerald)] transition group-hover:bg-[var(--ehsaas-emerald)] group-hover:text-white">
                        <ForwardArrow className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ehsaas-muted)]">
                      {lt(sub.description)}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--ehsaas-border)]/70 pt-3.5 text-xs font-bold">
                    {govtCount > 0 && (
                      <span className="rounded-full bg-teal-900 px-3 py-1 text-white">
                        <span className="ltr-token">{govtCount}</span> {t.explorer.filters.govt}
                      </span>
                    )}
                    {ngoCount > 0 && (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-950">
                        <span className="ltr-token">{ngoCount}</span> {t.explorer.filters.ngo}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== STEP 3: MATCHED GOVT SCHEMES & VERIFIED NGOs ==================== */}
      {(activeSubOption || selectedOrgFilterId) && (
        <div className="mt-8">
          {/* Context Breadcrumb & Back Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              {activeCategory && activeSubOption && (
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSubOption(null);
                      onSelectCategory(null);
                    }}
                    className="text-[var(--ehsaas-muted)] hover:text-[var(--ehsaas-emerald)]"
                  >
                    {t.explorer.steps[0]}
                  </button>
                  <span className="text-[var(--ehsaas-muted)]">/</span>
                  <button
                    type="button"
                    onClick={() => onSelectSubOption(null)}
                    className="text-[var(--ehsaas-emerald)] hover:underline"
                  >
                    {lt(activeCategory.name)}
                  </button>
                  <span className="text-[var(--ehsaas-muted)]">/</span>
                  <span className="rounded-full bg-[var(--ehsaas-gold-soft)] px-3 py-0.5 text-[var(--ehsaas-ink)]">
                    {lt(activeSubOption.name)}
                  </span>
                </div>
              )}
              <h3 className="mt-2 text-xl font-bold text-[var(--ehsaas-ink)]">
                {activeSubOption ? lt(activeSubOption.name) : t.explorer.step3Heading}
              </h3>
            </div>

            {!selectedOrgFilterId && activeCategory && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onSelectSubOption(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] px-3.5 py-2 text-xs font-bold text-[var(--ehsaas-ink)] hover:border-[var(--ehsaas-emerald)]"
                >
                  <BackArrow className="h-3.5 w-3.5" />
                  <span>{t.explorer.changeSubOption}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSubOption(null);
                    onSelectCategory(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] px-3.5 py-2 text-xs font-bold text-[var(--ehsaas-muted)] hover:text-[var(--ehsaas-emerald)]"
                >
                  {t.explorer.changeCategory}
                </button>
              </div>
            )}
          </div>

          {/* Filter Toolbar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-3.5 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              {(["all", "govt", "ngo"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setProviderFilter(mode)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                    providerFilter === mode
                      ? "bg-[var(--ehsaas-emerald)] text-white"
                      : "bg-[var(--ehsaas-bg-soft)] text-[var(--ehsaas-ink)] hover:bg-[var(--ehsaas-emerald-soft)]"
                  }`}
                >
                  {mode === "all"
                    ? t.explorer.filters.all
                    : mode === "govt"
                      ? t.explorer.filters.govt
                      : t.explorer.filters.ngo}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={provinceFilter}
                onChange={(e) => setProvinceFilter(e.target.value)}
                aria-label="Filter by province"
                className="rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--ehsaas-ink)]"
              >
                <option value="all">{t.explorer.filters.provinceAll}</option>
                {PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--ehsaas-ink)]">
                <input
                  type="checkbox"
                  checked={freeOnly}
                  onChange={(e) => setFreeOnly(e.target.checked)}
                  className="h-4 w-4 rounded accent-[var(--ehsaas-emerald)]"
                />
                <span>{t.explorer.filters.zeroInterestOnly}</span>
              </label>

              <span className="text-xs font-bold text-[var(--ehsaas-muted)]">
                {t.explorer.filters.showing}{" "}
                <span className="ltr-token text-[var(--ehsaas-emerald)]">
                  {matchedPrograms.length}
                </span>
              </span>
            </div>
          </div>

          {/* Program Cards Grid */}
          {matchedPrograms.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-10 text-center text-sm text-[var(--ehsaas-muted)]">
              {t.explorer.noMatches}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {matchedPrograms.map((program) => {
                const isExpanded = Boolean(expandedIds[program.id]);
                const inCompare = compareIds.includes(program.id);
                const isSpeaking = speakingId === `prog-${program.id}`;

                return (
                  <article
                    key={program.id}
                    className="flex flex-col justify-between rounded-3xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-6 shadow-sm transition hover:border-[var(--ehsaas-emerald)]/60 hover:shadow-md"
                  >
                    <div>
                      {/* Top Verification Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${
                              program.providerType === "govt"
                                ? "bg-teal-900 text-white"
                                : "bg-amber-100 text-amber-950"
                            }`}
                          >
                            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            {lt(program.verificationBadge)}
                          </span>
                          {statusBadge(program.status)}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            speakText(
                              `prog-${program.id}`,
                              `${lt(program.title)}. ${lt(program.benefitSummary)}. ${lt(program.summary)}`
                            )
                          }
                          aria-label={t.explorer.listenBtn}
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                            isSpeaking
                              ? "border-[var(--ehsaas-emerald)] bg-[var(--ehsaas-emerald)] text-white"
                              : "border-[var(--ehsaas-border)] text-[var(--ehsaas-muted)] hover:text-[var(--ehsaas-emerald)]"
                          }`}
                        >
                          {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                          <span>{isSpeaking ? t.explorer.stopListenBtn : t.explorer.listenBtn}</span>
                        </button>
                      </div>

                      {/* Title & Provider */}
                      <h4 className="mt-4 text-lg font-bold leading-snug text-[var(--ehsaas-ink)]">
                        {lt(program.title)}
                      </h4>
                      <p className="mt-1 text-xs font-semibold text-[var(--ehsaas-emerald)]">
                        {lt(program.organizationName)} •{" "}
                        <span className="ltr-token font-normal text-[var(--ehsaas-muted)]">
                          {program.verificationRef}
                        </span>
                      </p>

                      {/* Benefit Highlight Banner */}
                      <div className="mt-4 rounded-2xl border border-[var(--ehsaas-emerald)]/15 bg-[var(--ehsaas-emerald-soft)]/70 px-4 py-3">
                        <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--ehsaas-emerald)]">
                          {t.explorer.card.benefitLabel}
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-[var(--ehsaas-ink)]">
                          {lt(program.benefitSummary)}
                        </div>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-[var(--ehsaas-muted)]">
                        {lt(program.summary)}
                      </p>

                      {/* Quick Metadata */}
                      <div className="mt-4 grid grid-cols-1 gap-2 rounded-2xl bg-[var(--ehsaas-bg-soft)]/70 p-3 text-xs sm:grid-cols-2">
                        <div className="flex items-start gap-2">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ehsaas-emerald)]" />
                          <div>
                            <span className="font-bold text-[var(--ehsaas-ink)]">
                              {t.explorer.card.provincesLabel}:{" "}
                            </span>
                            <span className="text-[var(--ehsaas-muted)]">
                              {program.provinces.join(", ")}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ehsaas-emerald)]" />
                          <div>
                            <span className="font-bold text-[var(--ehsaas-ink)]">
                              {t.explorer.card.processingLabel}:{" "}
                            </span>
                            <span className="text-[var(--ehsaas-muted)]">
                              {lt(program.processingTime)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Expandable Requirements & Documents Checklist */}
                      <button
                        type="button"
                        onClick={() => toggleExpand(program.id)}
                        aria-expanded={isExpanded}
                        className="mt-4 flex w-full items-center justify-between rounded-xl border border-[var(--ehsaas-border)] px-3.5 py-2.5 text-xs font-bold text-[var(--ehsaas-emerald)] transition hover:bg-[var(--ehsaas-emerald-soft)]/50"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FileCheck2 className="h-4 w-4 text-[var(--ehsaas-gold)]" />
                          {isExpanded ? t.explorer.card.hideDetails : t.explorer.card.viewDetails}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="mt-3 space-y-4 rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] p-4 text-xs">
                          <div>
                            <h5 className="font-bold text-[var(--ehsaas-ink)]">
                              {t.explorer.card.eligibilityHeading}
                            </h5>
                            <ul className="mt-2 space-y-1.5 text-[var(--ehsaas-muted)]">
                              {program.eligibilityCriteria.map((crit, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ehsaas-emerald)]" />
                                  <span>{lt(crit)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h5 className="font-bold text-[var(--ehsaas-ink)]">
                              {t.explorer.card.documentsHeading}
                            </h5>
                            <ul className="mt-2 space-y-1.5">
                              {program.requiredDocuments.map((doc) => (
                                <li
                                  key={doc.id}
                                  className="flex items-center justify-between gap-2 rounded-lg bg-[var(--ehsaas-surface)] px-2.5 py-1.5"
                                >
                                  <span className="text-[var(--ehsaas-ink)]">{lt(doc.label)}</span>
                                  <span
                                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                      doc.mandatory
                                        ? "bg-rose-100 text-rose-800"
                                        : "bg-stone-200 text-stone-700"
                                    }`}
                                  >
                                    {doc.mandatory
                                      ? t.explorer.card.mandatoryTag
                                      : t.explorer.card.optionalTag}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ehsaas-border)] pt-2.5 text-[11px]">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ehsaas-ink)]">
                              <Phone className="h-3.5 w-3.5 text-[var(--ehsaas-emerald)]" />
                              {t.explorer.card.helplineLabel}:{" "}
                              <span className="ltr-token font-bold">{program.helpline}</span>
                            </span>
                            <a
                              href={program.officialPortalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-bold text-[var(--ehsaas-emerald)] underline"
                            >
                              <span>{t.explorer.card.officialPortal}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Footer */}
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--ehsaas-border)]/70 pt-4">
                      <button
                        type="button"
                        onClick={() => onApplyProgram(program)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[var(--ehsaas-emerald)] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--ehsaas-emerald-dark)]"
                      >
                        <span>{t.explorer.card.applyNow}</span>
                        <ForwardArrow className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCompare(program.id)}
                        aria-pressed={inCompare}
                        className={`inline-flex items-center gap-1.5 rounded-2xl border px-3.5 py-3 text-xs font-bold transition ${
                          inCompare
                            ? "border-[var(--ehsaas-gold)] bg-[var(--ehsaas-gold-soft)] text-[var(--ehsaas-ink)]"
                            : "border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] text-[var(--ehsaas-muted)] hover:border-[var(--ehsaas-emerald)] hover:text-[var(--ehsaas-emerald)]"
                        }`}
                      >
                        <Scale className="h-4 w-4" />
                        <span>
                          {inCompare ? t.explorer.card.compareAdded : t.explorer.card.compareAdd}
                        </span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Sticky Compare Tray */}
      {comparePrograms.length > 0 && (
        <div className="no-print fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/50 bg-[var(--ehsaas-emerald-dark)] px-5 py-3.5 text-white shadow-2xl">
          <div className="flex items-center gap-2 text-xs font-bold sm:text-sm">
            <Scale className="h-4 w-4 text-amber-400" />
            <span>
              <span className="ltr-token text-amber-300">{comparePrograms.length}</span>{" "}
              {t.explorer.compareBar.selected}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="rounded-xl border border-white/20 px-3 py-1.5 text-xs font-semibold text-stone-200 hover:bg-white/10"
            >
              {t.explorer.compareBar.clearBtn}
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="rounded-xl bg-amber-400 px-4 py-1.5 text-xs font-extrabold text-emerald-950 hover:bg-amber-300"
            >
              {t.explorer.compareBar.compareBtn}
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {compareOpen && comparePrograms.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t.explorer.compareBar.modalTitle}
        >
          <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--ehsaas-border)] pb-4">
              <h3 className="font-display text-xl font-bold text-[var(--ehsaas-ink)]">
                {t.explorer.compareBar.modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
                className="rounded-xl border border-[var(--ehsaas-border)] p-2 hover:bg-[var(--ehsaas-bg-soft)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-start text-xs">
                <thead>
                  <tr className="border-b border-[var(--ehsaas-border)]">
                    <th className="w-40 p-3 text-start font-bold text-[var(--ehsaas-muted)]">
                      {t.explorer.compareBar.rowProvider}
                    </th>
                    {comparePrograms.map((p) => (
                      <th key={p.id} className="p-3 text-start align-top">
                        <div className="text-sm font-bold text-[var(--ehsaas-ink)]">{lt(p.title)}</div>
                        <div className="mt-1 text-[11px] font-semibold text-[var(--ehsaas-emerald)]">
                          {lt(p.organizationName)}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ehsaas-border)]/70">
                  <tr>
                    <td className="p-3 font-bold text-[var(--ehsaas-ink)]">
                      {t.explorer.compareBar.rowBenefit}
                    </td>
                    {comparePrograms.map((p) => (
                      <td key={p.id} className="p-3 font-semibold text-[var(--ehsaas-emerald)]">
                        {lt(p.benefitSummary)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-[var(--ehsaas-ink)]">
                      {t.explorer.compareBar.rowVerification}
                    </td>
                    {comparePrograms.map((p) => (
                      <td key={p.id} className="p-3 text-[var(--ehsaas-muted)]">
                        {lt(p.verificationBadge)} ({p.verificationRef})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-[var(--ehsaas-ink)]">
                      {t.explorer.compareBar.rowProcessing}
                    </td>
                    {comparePrograms.map((p) => (
                      <td key={p.id} className="p-3 text-[var(--ehsaas-muted)]">
                        {lt(p.processingTime)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 align-top font-bold text-[var(--ehsaas-ink)]">
                      {t.explorer.compareBar.rowEligibility}
                    </td>
                    {comparePrograms.map((p) => (
                      <td key={p.id} className="p-3 align-top text-[var(--ehsaas-muted)]">
                        <ul className="list-disc space-y-1 ps-4">
                          {p.eligibilityCriteria.map((c, idx) => (
                            <li key={idx}>{lt(c)}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 align-top font-bold text-[var(--ehsaas-ink)]">
                      {t.explorer.compareBar.rowDocuments}
                    </td>
                    {comparePrograms.map((p) => (
                      <td key={p.id} className="p-3 align-top text-[var(--ehsaas-muted)]">
                        <ul className="list-disc space-y-1 ps-4">
                          {p.requiredDocuments.map((d) => (
                            <li key={d.id}>{lt(d.label)}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3" />
                    {comparePrograms.map((p) => (
                      <td key={p.id} className="p-3">
                        <button
                          type="button"
                          onClick={() => {
                            setCompareOpen(false);
                            onApplyProgram(p);
                          }}
                          className="w-full rounded-xl bg-[var(--ehsaas-emerald)] px-4 py-2.5 text-xs font-bold text-white hover:bg-[var(--ehsaas-emerald-dark)]"
                        >
                          {t.explorer.card.applyNow}
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
