"use client";

import React, { useEffect, useState } from "react";
import { X, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { RELIEF_CATEGORIES } from "@/data/reliefCatalog";
import { getFreshCsrfToken } from "@/lib/client/csrfClient";

interface NgoRegisterModalProps {
  open: boolean;
  onClose: () => void;
}

export function NgoRegisterModal({ open, onClose }: NgoRegisterModalProps) {
  const { t, lt } = useLocale();
  const [orgName, setOrgName] = useState("");
  const [authority, setAuthority] = useState<"PCP" | "SECP" | "SocialWelfare" | "TrustAct" | "GovtAgency">("PCP");
  const [regNo, setRegNo] = useState("");
  const [website, setWebsite] = useState("https://");
  const [helpline, setHelpline] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCats, setSelectedCats] = useState<string[]>(["education"]);
  const [summary, setSummary] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refId, setRefId] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setError(null);
      setRefId(null);
      void getFreshCsrfToken(true).catch(() => {});
    }
  }, [open]);

  if (!open) return null;

  const toggleCat = (id: string) => {
    setSelectedCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCats.length === 0) {
      setError("Please select at least one relief category.");
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      const csrfToken = await getFreshCsrfToken();
      const res = await fetch("/api/ngo-register", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "x-ehsaas-csrf": csrfToken,
        },
        body: JSON.stringify({
          organizationName: orgName,
          registrationAuthority: authority,
          registrationNumber: regNo,
          officialWebsite: website,
          helpline,
          headOfficeCity: city,
          contactEmail: email,
          reliefCategories: selectedCats,
          summary,
          website: honeypot,
        }),
      });
      const data = (await res.json()) as { success?: boolean; referenceId?: string; error?: string };
      if (!res.ok || !data.success || !data.referenceId) {
        setError(data.error || "Please verify all required fields (HTTPS URL & valid email).");
      } else {
        setRefId(data.referenceId);
      }
    } catch {
      setError("Network error while submitting organization credentials.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.ngoModal.title}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--ehsaas-border)] bg-[var(--ehsaas-emerald-dark)] px-6 py-5 text-white">
          <div>
            <h3 className="text-lg font-bold">{t.ngoModal.title}</h3>
            <p className="mt-1 text-xs text-stone-300">{t.ngoModal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl bg-white/10 p-2 hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {refId ? (
          <div className="p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-[var(--ehsaas-emerald)]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h4 className="font-display mt-3 text-xl font-bold text-[var(--ehsaas-ink)]">
              {t.ngoModal.successTitle}
            </h4>
            <p className="mt-2 text-sm text-[var(--ehsaas-muted)]">{t.ngoModal.successDesc}</p>
            <div className="ltr-token mt-4 rounded-2xl border-2 border-[var(--ehsaas-emerald)] bg-[var(--ehsaas-bg)] py-3 text-xl font-extrabold text-[var(--ehsaas-emerald)]">
              {refId}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-[var(--ehsaas-emerald)] px-6 py-2.5 text-xs font-bold text-white"
            >
              {t.applyModal.closeBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs font-semibold text-rose-900">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold">{t.ngoModal.orgName} *</label>
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold">{t.ngoModal.authority} *</label>
                <select
                  value={authority}
                  onChange={(e) => setAuthority(e.target.value as typeof authority)}
                  className="mt-1 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm"
                >
                  <option value="PCP">Pakistan Centre for Philanthropy (PCP)</option>
                  <option value="SECP">SECP Section 42 Non-Profit</option>
                  <option value="SocialWelfare">Social Welfare Department</option>
                  <option value="TrustAct">Registered Welfare Trust Act</option>
                  <option value="GovtAgency">Government Agency (.gov.pk)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold">{t.ngoModal.regNo} *</label>
                <input
                  type="text"
                  required
                  value={regNo}
                  onChange={(e) => setRegNo(e.target.value)}
                  placeholder="e.g., PCP-R2/2025/..."
                  className="ltr-token mt-1 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold">{t.ngoModal.website} *</label>
                <input
                  type="url"
                  required
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="ltr-token mt-1 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold">{t.ngoModal.helpline} *</label>
                <input
                  type="text"
                  required
                  value={helpline}
                  onChange={(e) => setHelpline(e.target.value)}
                  placeholder="e.g., 0800-XXXXX"
                  className="ltr-token mt-1 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold">{t.ngoModal.city} *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold">{t.ngoModal.email} *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="ltr-token mt-1 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold">{t.ngoModal.categories} *</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {RELIEF_CATEGORIES.map((cat) => {
                  const active = selectedCats.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCat(cat.id)}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                        active
                          ? "bg-[var(--ehsaas-emerald)] text-white"
                          : "border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] text-[var(--ehsaas-muted)]"
                      }`}
                    >
                      {lt(cat.name)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold">{t.ngoModal.summary} *</label>
              <textarea
                rows={3}
                required
                minLength={20}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 border-t border-[var(--ehsaas-border)] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[var(--ehsaas-border)] px-4 py-2 text-xs font-bold"
              >
                {t.applyModal.closeBtn}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ehsaas-emerald)] px-5 py-2.5 text-xs font-bold text-white hover:bg-[var(--ehsaas-emerald-dark)] disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4 text-amber-300" />
                <span>{t.ngoModal.submitBtn}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
