"use client";

import React, { useEffect, useState } from "react";
import {
  Search,
  ShieldCheck,
  CheckCircle2,
  Clock,
  FileCheck,
  Trash2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { getFreshCsrfToken } from "@/lib/client/csrfClient";

interface TrackedApplication {
  trackingId: string;
  programId: string;
  programTitle: { en: string; ur: string };
  organizationName: { en: string; ur: string };
  officialPortalUrl: string;
  helpline: string;
  applicantFirstName: string;
  maskedCnic: string;
  maskedPhone: string;
  province: string;
  uploadedCount: number;
  status: string;
  submittedAt: string;
}

interface TrackApplicationSectionProps {
  prefillTrackingId?: string;
  prefillCnicLast4?: string;
}

export function TrackApplicationSection({
  prefillTrackingId,
  prefillCnicLast4,
}: TrackApplicationSectionProps) {
  const { t, lt } = useLocale();
  const [trackingId, setTrackingId] = useState("");
  const [cnicLast4, setCnicLast4] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackedApplication | null>(null);
  const [erasedMsg, setErasedMsg] = useState<string | null>(null);
  const [erasing, setErasing] = useState(false);

  const performLookup = async (tid: string, last4: string) => {
    setLoading(true);
    setError(null);
    setErasedMsg(null);
    setResult(null);

    try {
      const res = await fetch("/api/applications/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trackingId: tid.trim().toUpperCase(), cnicLast4: last4.trim() }),
      });
      const data = (await res.json()) as {
        found?: boolean;
        application?: TrackedApplication;
        error?: string;
      };
      if (!res.ok || !data.found || !data.application) {
        setError(data.error || "Application not found.");
      } else {
        setResult(data.application);
      }
    } catch {
      setError("Network error while checking status.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (prefillTrackingId && prefillCnicLast4) {
      setTrackingId(prefillTrackingId);
      setCnicLast4(prefillCnicLast4);
      void performLookup(prefillTrackingId, prefillCnicLast4);
    }
  }, [prefillTrackingId, prefillCnicLast4]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performLookup(trackingId, cnicLast4);
  };

  const handleErase = async () => {
    if (!result) return;
    if (!window.confirm(t.tracker.eraseConfirm)) return;
    setErasing(true);
    setError(null);
    try {
      const csrfToken = await getFreshCsrfToken(true);
      const res = await fetch("/api/applications/track", {
        method: "DELETE",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "x-ehsaas-csrf": csrfToken,
        },
        body: JSON.stringify({
          trackingId: result.trackingId,
          cnicLast4: cnicLast4.trim(),
        }),
      });
      const data = (await res.json()) as { erased?: boolean; error?: string };
      if (!res.ok || !data.erased) {
        setError(data.error || "Could not erase data.");
      } else {
        setResult(null);
        setErasedMsg(t.tracker.erasedSuccess);
      }
    } catch {
      setError("Network error while erasing data.");
    } finally {
      setErasing(false);
    }
  };

  return (
    <section
      id="track-application"
      className="border-y border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg-soft)]/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--ehsaas-gold)]">
            {t.tracker.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-[var(--ehsaas-ink)] sm:text-4xl">
            {t.tracker.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--ehsaas-muted)] sm:text-base">
            {t.tracker.subtitle}
          </p>
        </div>

        {/* Lookup Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-3xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] p-6 shadow-sm"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                {t.tracker.trackingIdLabel}
              </label>
              <input
                type="text"
                required
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
                placeholder={t.tracker.trackingIdPlaceholder}
                className="ltr-token mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-4 py-3 text-sm font-semibold text-[var(--ehsaas-ink)]"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                {t.tracker.cnicLast4Label}
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                required
                value={cnicLast4}
                onChange={(e) => setCnicLast4(e.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder={t.tracker.cnicLast4Placeholder}
                className="ltr-token mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-4 py-3 text-sm font-semibold text-[var(--ehsaas-ink)]"
              />
            </div>

            <div className="flex items-end sm:col-span-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--ehsaas-emerald)] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[var(--ehsaas-emerald-dark)] disabled:opacity-60"
              >
                <Search className="h-4 w-4" />
                <span>{loading ? t.tracker.checkingBtn : t.tracker.checkBtn}</span>
              </button>
            </div>
          </div>

          {error && (
            <div
              className="mt-4 flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-900"
              role="alert"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-700" />
              <span>{error}</span>
            </div>
          )}

          {erasedMsg && (
            <div
              className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900"
              role="status"
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
              <span>{erasedMsg}</span>
            </div>
          )}
        </form>

        {/* Verified Application Status Result */}
        {result && (
          <div className="mt-6 rounded-3xl border border-[var(--ehsaas-emerald)]/30 bg-[var(--ehsaas-surface)] p-6 shadow-md">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--ehsaas-border)] pb-4">
              <div>
                <span className="ltr-token inline-flex items-center gap-1.5 rounded-full bg-[var(--ehsaas-emerald-soft)] px-3 py-1 text-xs font-extrabold text-[var(--ehsaas-emerald)]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {result.trackingId}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[var(--ehsaas-ink)]">
                  {lt(result.programTitle)}
                </h3>
                <p className="text-xs font-semibold text-[var(--ehsaas-muted)]">
                  {lt(result.organizationName)}
                </p>
              </div>
              {result.officialPortalUrl && (
                <a
                  href={result.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-[var(--ehsaas-border)] px-3 py-1.5 text-xs font-bold text-[var(--ehsaas-emerald)] hover:bg-[var(--ehsaas-emerald-soft)]"
                >
                  <span>{t.explorer.card.officialPortal}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* 3-Stage Status Timeline */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-300 bg-emerald-50 p-3.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
                <div className="text-xs font-bold text-emerald-950">{t.tracker.statusReceived}</div>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-3.5">
                <Clock className="h-5 w-5 shrink-0 text-amber-700" />
                <div className="text-xs font-bold text-amber-950">{t.tracker.statusReview}</div>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] p-3.5 opacity-75">
                <FileCheck className="h-5 w-5 shrink-0 text-[var(--ehsaas-muted)]" />
                <div className="text-xs font-semibold text-[var(--ehsaas-muted)]">
                  {t.tracker.statusForwarded}
                </div>
              </div>
            </div>

            {/* Masked Citizen Details */}
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[var(--ehsaas-bg)] p-4 text-xs sm:grid-cols-4">
              <div>
                <div className="text-[11px] text-[var(--ehsaas-muted)]">{t.tracker.applicantLabel}</div>
                <div className="mt-0.5 font-bold text-[var(--ehsaas-ink)]">
                  {result.applicantFirstName} ({result.province})
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[var(--ehsaas-muted)]">{t.tracker.maskedCnic}</div>
                <div className="ltr-token mt-0.5 font-bold text-[var(--ehsaas-ink)]">
                  {result.maskedCnic}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[var(--ehsaas-muted)]">{t.tracker.maskedPhone}</div>
                <div className="ltr-token mt-0.5 font-bold text-[var(--ehsaas-ink)]">
                  {result.maskedPhone}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[var(--ehsaas-muted)]">{t.tracker.attachedDocs}</div>
                <div className="ltr-token mt-0.5 font-bold text-[var(--ehsaas-emerald)]">
                  {result.uploadedCount}
                </div>
              </div>
            </div>

            {/* Citizen Right to Erasure */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ehsaas-border)] pt-4">
              <span className="text-xs text-[var(--ehsaas-muted)]">
                {t.tracker.submittedAt}:{" "}
                <span className="ltr-token font-semibold text-[var(--ehsaas-ink)]">
                  {new Date(result.submittedAt).toLocaleString()}
                </span>
              </span>

              <button
                type="button"
                disabled={erasing}
                onClick={handleErase}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-800 transition hover:bg-rose-100 disabled:opacity-60"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{t.tracker.eraseBtn}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
