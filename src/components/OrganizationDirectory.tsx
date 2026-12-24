"use client";

import React, { useMemo, useState } from "react";
import { BadgeCheck, Search, Phone, ExternalLink, ArrowRight, ArrowLeft, PlusCircle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { VERIFIED_ORGANIZATIONS, getProgramsByOrg } from "@/data/reliefCatalog";

interface OrganizationDirectoryProps {
  onSelectOrganization: (orgId: string) => void;
  onOpenRegisterNgo: () => void;
}

export function OrganizationDirectory({
  onSelectOrganization,
  onOpenRegisterNgo,
}: OrganizationDirectoryProps) {
  const { t, lt, isRtl } = useLocale();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "govt" | "ngo">("all");

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VERIFIED_ORGANIZATIONS.filter((org) => {
      if (typeFilter !== "all" && org.type !== typeFilter) return false;
      if (!q) return true;
      return [org.name.en, org.name.ur, org.mission.en, org.mission.ur, org.registrationRef]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [search, typeFilter]);

  return (
    <section id="organizations" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--ehsaas-gold)]">
            {t.organizations.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-[var(--ehsaas-ink)] sm:text-4xl">
            {t.organizations.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ehsaas-muted)] sm:text-base">
            {t.organizations.subtitle}
          </p>
        </div>

        {/* Search & Type Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] px-3 py-2">
            <Search className="h-4 w-4 text-[var(--ehsaas-muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.organizations.searchPlaceholder}
              className="w-56 bg-transparent px-2 text-xs text-[var(--ehsaas-ink)] focus:outline-none sm:w-64"
            />
          </div>
          {(["all", "govt", "ngo"] as const).map((tp) => (
            <button
              key={tp}
              type="button"
              onClick={() => setTypeFilter(tp)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                typeFilter === tp
                  ? "bg-[var(--ehsaas-emerald)] text-white"
                  : "border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] text-[var(--ehsaas-ink)] hover:border-[var(--ehsaas-emerald)]"
              }`}
            >
              {tp === "all"
                ? t.organizations.allTypes
                : tp === "govt"
                  ? t.organizations.govtOnly
                  : t.organizations.ngoOnly}
            </button>
          ))}
        </div>
      </div>

      {/* Verified Organizations Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((org) => {
          const schemeCount = getProgramsByOrg(org.id).length;
          return (
            <div
              key={org.id}
              className="flex flex-col justify-between rounded-3xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-5 shadow-sm transition hover:border-[var(--ehsaas-emerald)] hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`ltr-token flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xs font-extrabold ${
                        org.type === "govt"
                          ? "bg-teal-900 text-amber-300"
                          : "bg-[var(--ehsaas-emerald)] text-white"
                      }`}
                    >
                      {org.shortCode}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold leading-snug text-[var(--ehsaas-ink)]">
                        {lt(org.name)}
                      </h3>
                      <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--ehsaas-emerald)]">
                        <BadgeCheck className="h-3.5 w-3.5 text-[var(--ehsaas-gold)]" />
                        {lt(org.verificationLabel)}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[var(--ehsaas-muted)]">
                  {lt(org.mission)}
                </p>

                <div className="mt-3 space-y-1 text-[11px] text-[var(--ehsaas-muted)]">
                  <div className="ltr-token font-semibold text-[var(--ehsaas-ink)]/80">
                    {org.registrationRef}
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3 w-3 text-[var(--ehsaas-emerald)]" />
                      <span className="ltr-token font-bold text-[var(--ehsaas-ink)]">
                        {org.helpline}
                      </span>
                    </span>
                    <a
                      href={org.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[var(--ehsaas-emerald)] hover:underline"
                    >
                      <span>{t.explorer.card.officialPortal}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              {schemeCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectOrganization(org.id);
                    document.getElementById("relief-explorer")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-4 flex w-full items-center justify-between rounded-2xl bg-[var(--ehsaas-emerald-soft)] px-4 py-2.5 text-xs font-bold text-[var(--ehsaas-emerald)] transition hover:bg-[var(--ehsaas-emerald)] hover:text-white"
                >
                  <span>
                    {t.organizations.viewSchemes} (<span className="ltr-token">{schemeCount}</span>)
                  </span>
                  <ArrowIcon className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Register Your Verified NGO CTA Card */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[var(--ehsaas-gold)]/40 bg-[var(--ehsaas-gold-soft)] p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-2xl">
          <h3 className="font-display text-xl font-bold text-[var(--ehsaas-ink)]">
            {t.organizations.registerCtaTitle}
          </h3>
          <p className="mt-1.5 text-sm text-[var(--ehsaas-muted)]">
            {t.organizations.registerCtaDesc}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenRegisterNgo}
          className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-[var(--ehsaas-emerald)] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--ehsaas-emerald-dark)]"
        >
          <PlusCircle className="h-4 w-4 text-amber-300" />
          <span>{t.organizations.registerCtaBtn}</span>
        </button>
      </div>
    </section>
  );
}
