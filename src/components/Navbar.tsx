"use client";

import React, { useState } from "react";
import { PhoneCall, Menu, X, PlusCircle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { EhsaasLogo } from "./EhsaasLogo";

interface NavbarProps {
  onOpenEmergency: () => void;
  onOpenRegisterNgo: () => void;
}

export function Navbar({ onOpenEmergency, onOpenRegisterNgo }: NavbarProps) {
  const { t, locale, setLocale } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "#relief-explorer", label: t.nav.explore },
    { href: "#eligibility-matcher", label: t.nav.matcher },
    { href: "#organizations", label: t.nav.organizations },
    { href: "#track-application", label: t.nav.track },
    { href: "#security-trust", label: t.nav.security },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand Crest */}
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <EhsaasLogo
            size="md"
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold leading-tight text-[var(--ehsaas-emerald)]">
              {t.brandName}
              <span className="ms-2 text-sm font-semibold text-[var(--ehsaas-gold)]">
                {locale === "en" ? "احساس" : "Ehsaas"}
              </span>
            </span>
            <span className="text-[11px] font-medium text-[var(--ehsaas-muted)]">
              {t.brandTagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--ehsaas-ink)] transition hover:bg-[var(--ehsaas-emerald-soft)] hover:text-[var(--ehsaas-emerald)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Pills */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onOpenRegisterNgo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ehsaas-ink)] transition hover:border-[var(--ehsaas-emerald)] hover:text-[var(--ehsaas-emerald)]"
          >
            <PlusCircle className="h-4 w-4 text-[var(--ehsaas-gold)]" aria-hidden="true" />
            <span>{t.nav.registerNgo}</span>
          </button>
          <button
            type="button"
            onClick={onOpenEmergency}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-700 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-800"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.emergencyBtn}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "ur" : "en")}
            className="rounded-lg border border-[var(--ehsaas-emerald)]/30 bg-[var(--ehsaas-emerald-soft)] px-2.5 py-1.5 text-xs font-bold text-[var(--ehsaas-emerald)]"
          >
            {locale === "en" ? "اردو" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-2 text-[var(--ehsaas-ink)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] px-4 pb-4 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--ehsaas-ink)] hover:bg-[var(--ehsaas-emerald-soft)]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[var(--ehsaas-border)] pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRegisterNgo();
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--ehsaas-border)] px-4 py-2.5 text-sm font-semibold text-[var(--ehsaas-ink)]"
              >
                <PlusCircle className="h-4 w-4 text-[var(--ehsaas-gold)]" />
                {t.nav.registerNgo}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEmergency();
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <PhoneCall className="h-4 w-4" />
                {t.emergencyBtn}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
