"use client";

import React from "react";
import { ShieldCheck, Lock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

export function SecurityTrustSection() {
  const { t } = useLocale();

  return (
    <section id="security-trust" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--ehsaas-emerald-soft)] px-3 py-1 text-xs font-extrabold text-[var(--ehsaas-emerald)]">
          <Lock className="h-3.5 w-3.5 text-[var(--ehsaas-gold)]" />
          <span>{t.security.eyebrow}</span>
        </div>
        <h2 className="font-display mt-3 text-2xl font-bold text-[var(--ehsaas-ink)] sm:text-4xl">
          {t.security.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ehsaas-muted)] sm:text-base">
          {t.security.subtitle}
        </p>
      </div>

      {/* 6 Active Security Protocol Layers */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {t.security.layers.map((layer) => (
          <div
            key={layer.badge}
            className="rounded-3xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-6 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="ltr-token rounded-full bg-[var(--ehsaas-emerald)] px-3 py-1 text-[11px] font-extrabold text-amber-300">
                {layer.badge}
              </span>
              <ShieldCheck className="h-5 w-5 text-[var(--ehsaas-emerald)]" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[var(--ehsaas-ink)]">{layer.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ehsaas-muted)]">{layer.desc}</p>
          </div>
        ))}
      </div>

      {/* Pakistan Citizen Anti-Scam Safety Checklist */}
      <div className="mt-8 rounded-3xl border-2 border-amber-400/60 bg-[var(--ehsaas-gold-soft)] p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-amber-950">
          <AlertTriangle className="h-6 w-6 shrink-0 text-amber-700" aria-hidden="true" />
          <h3 className="font-display text-xl font-bold">{t.security.scamTitle}</h3>
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {t.security.scamRules.map((rule, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-2xl border border-amber-300/60 bg-white/90 p-4 text-xs font-semibold leading-relaxed text-[var(--ehsaas-ink)]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ehsaas-emerald)]" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
