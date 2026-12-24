"use client";

import React from "react";
import { X, PhoneCall } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

interface EmergencyModalProps {
  open: boolean;
  onClose: () => void;
}

export function EmergencyModal({ open, onClose }: EmergencyModalProps) {
  const { t } = useLocale();
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.emergencyModal.title}
    >
      <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--ehsaas-border)] bg-rose-800 px-6 py-5 text-white">
          <div>
            <h3 className="text-lg font-bold">{t.emergencyModal.title}</h3>
            <p className="mt-1 text-xs text-rose-100">{t.emergencyModal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close emergency helplines"
            className="rounded-xl bg-white/15 p-2 hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-2">
          {t.emergencyModal.lines.map((line) => (
            <div
              key={line.name}
              className="flex flex-col justify-between rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] p-4"
            >
              <div>
                <div className="text-sm font-bold text-[var(--ehsaas-ink)]">{line.name}</div>
                <div className="mt-1 text-xs text-[var(--ehsaas-muted)]">{line.desc}</div>
              </div>
              <div className="mt-3 inline-flex items-center gap-2 text-base font-extrabold text-[var(--ehsaas-emerald)]">
                <PhoneCall className="h-4 w-4 shrink-0 text-rose-700" />
                <span className="ltr-token">{line.number}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
