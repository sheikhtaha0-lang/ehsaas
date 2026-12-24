"use client";

import React from "react";
import { PhoneCall, Lock } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { EhsaasLogo } from "./EhsaasLogo";

export function Footer() {
  const { t, locale } = useLocale();

  return (
    <footer className="no-print border-t border-[var(--ehsaas-border)] bg-[var(--ehsaas-emerald-dark)] text-stone-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <EhsaasLogo size="md" />
              <div>
                <div className="font-display text-lg font-bold text-white">
                  {t.brandName}{" "}
                  <span className="ms-1 text-sm text-amber-300">
                    {locale === "en" ? "احساس" : "Ehsaas"}
                  </span>
                </div>
                <div className="text-[11px] text-stone-300">{t.brandTagline}</div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-stone-300">{t.footer.mission}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-amber-200">
              <Lock className="h-3.5 w-3.5" />
              <span>AES-256-GCM • OWASP CSP • Zero Agent Fees</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="#relief-explorer" className="hover:text-white">
                  {t.nav.explore}
                </a>
              </li>
              <li>
                <a href="#eligibility-matcher" className="hover:text-white">
                  {t.nav.matcher}
                </a>
              </li>
              <li>
                <a href="#organizations" className="hover:text-white">
                  {t.nav.organizations}
                </a>
              </li>
              <li>
                <a href="#track-application" className="hover:text-white">
                  {t.nav.track}
                </a>
              </li>
              <li>
                <a href="#security-trust" className="hover:text-white">
                  {t.nav.security}
                </a>
              </li>
            </ul>
          </div>

          {/* Key Helplines */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              {t.footer.helplinesTitle}
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li className="flex items-center justify-between gap-2">
                <span>BISP / Ehsaas Official</span>
                <span className="ltr-token font-bold text-white">0800-26477 / 8171</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Sehat Sahulat Card</span>
                <span className="ltr-token font-bold text-white">0800-09009 / 8500</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Pakistan Bait-ul-Mal</span>
                <span className="ltr-token font-bold text-white">111-111-726</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1">
                  <PhoneCall className="h-3.5 w-3.5 text-rose-400" />
                  Edhi / Rescue 1122
                </span>
                <span className="ltr-token font-bold text-white">115 / 1122</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Transparent Source & Legal Disclaimer */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-[11px] leading-relaxed text-stone-300">
          <div className="font-bold text-amber-200">{t.footer.disclaimerTitle}</div>
          <p className="mt-1">{t.footer.disclaimerBody}</p>
        </div>

        <div className="mt-6 border-t border-white/10 pt-5 text-center text-[11px] text-stone-400">
          © {new Date().getFullYear()} {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
