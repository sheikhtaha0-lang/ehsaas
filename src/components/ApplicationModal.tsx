"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  X,
  Lock,
  Upload,
  CheckCircle2,
  Copy,
  Printer,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
  Trash2,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { ReliefProgram } from "@/data/reliefCatalog";
import { PROVINCES } from "@/lib/security/validation";
import { getFreshCsrfToken } from "@/lib/client/csrfClient";
import { EhsaasLogo } from "./EhsaasLogo";

interface ReceiptData {
  trackingId: string;
  programId: string;
  programTitle: { en: string; ur: string };
  organizationName: { en: string; ur: string };
  officialPortalUrl: string;
  helpline: string;
  maskedCnic: string;
  maskedPhone: string;
  applicantFirstName: string;
  province: string;
  uploadedCount: number;
  status: string;
  encryptionProtocol: string;
  submittedAt: string;
}

interface ApplicationModalProps {
  program: ReliefProgram | null;
  onClose: () => void;
  onJumpToTracker: (trackingId: string, cnicLast4: string) => void;
}

function formatCnicInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 13);
  if (digits.length <= 5) return digits;
  if (digits.length <= 12) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12)}`;
}

export function ApplicationModal({
  program,
  onClose,
  onJumpToTracker,
}: ApplicationModalProps) {
  const { t, lt } = useLocale();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState("");
  const [cnic, setCnic] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [province, setProvince] = useState<string>(PROVINCES[0]);
  const [city, setCity] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [familyMembers, setFamilyMembers] = useState("4");
  const [customAnswers, setCustomAnswers] = useState<Record<string, string>>({});
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [zeroFeeAck, setZeroFeeAck] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);
  const [copied, setCopied] = useState(false);
  const formStartedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (!program) return;
    setStep(1);
    setErrorMsg(null);
    setReceipt(null);
    setCustomAnswers({});
    setCheckedDocs([]);
    setFiles([]);
    setPrivacyConsent(false);
    setZeroFeeAck(false);
    setHoneypot("");
    formStartedAtRef.current = Date.now();
    // Pre-warm CSRF cookie silently so submission is instant & secure
    void getFreshCsrfToken(true).catch(() => {});
  }, [program]);

  if (!program) return null;

  const validateStep1 = (): boolean => {
    if (fullName.trim().length < 3) {
      setErrorMsg("Please enter your full name (at least 3 characters).");
      return false;
    }
    if (!/^\d{5}-\d{7}-\d$/.test(cnic)) {
      setErrorMsg("Enter a valid 13-digit CNIC (e.g., 35202-1234567-1).");
      return false;
    }
    const cleanPhone = phone.replace(/[\s-]/g, "");
    if (!/^(?:\+92|0)3\d{9}$/.test(cleanPhone)) {
      setErrorMsg("Enter a valid Pakistani mobile number (e.g., 03001234567).");
      return false;
    }
    if (city.trim().length < 2) {
      setErrorMsg("Please enter your city or tehsil.");
      return false;
    }
    if (monthlyIncome === "" || Number(monthlyIncome) < 0) {
      setErrorMsg("Please enter your approximate monthly household income in PKR.");
      return false;
    }
    setErrorMsg(null);
    return true;
  };

  const validateStep2 = (): boolean => {
    for (const field of program.customFields) {
      if (field.required && !(customAnswers[field.key] || "").trim()) {
        setErrorMsg(`Please complete required field: ${lt(field.label)}`);
        return false;
      }
    }
    setErrorMsg(null);
    return true;
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files || []);
    const allowedExt = /\.(pdf|jpe?g|png)$/i;
    for (const f of picked) {
      if (!allowedExt.test(f.name)) {
        setErrorMsg("Only PDF, JPG, or PNG documents are allowed.");
        return;
      }
      if (f.size > 5 * 1024 * 1024) {
        setErrorMsg(`File "${f.name}" exceeds the 5 MB security limit.`);
        return;
      }
    }
    setErrorMsg(null);
    setFiles((prev) => [...prev, ...picked].slice(0, 4));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyConsent || !zeroFeeAck) {
      setErrorMsg("Please confirm both the Encryption Privacy Consent and Zero-Fee confirmation.");
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const csrfToken = await getFreshCsrfToken();

      const payload = {
        programId: program.id,
        categoryId: program.categoryId,
        subOptionId: program.subOptionId,
        fullName: fullName.trim(),
        cnic,
        phone: phone.replace(/[\s-]/g, ""),
        email: email.trim(),
        province,
        city: city.trim(),
        monthlyIncomePkr: Number(monthlyIncome),
        familyMembers: Number(familyMembers) || 1,
        customAnswers,
        checkedDocuments: checkedDocs,
        privacyConsent: true,
        zeroFeeAck: true,
        website: honeypot,
        formStartedAt: formStartedAtRef.current,
      };

      const fd = new FormData();
      fd.append("payload", JSON.stringify(payload));
      for (const file of files) {
        fd.append("documents", file, file.name);
      }

      const res = await fetch("/api/applications", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "x-ehsaas-csrf": csrfToken,
        },
        body: fd,
      });

      const data = (await res.json()) as {
        success?: boolean;
        receipt?: ReceiptData;
        error?: string;
      };

      if (!res.ok || !data.success || !data.receipt) {
        setErrorMsg(data.error || "Could not submit application. Please review your details.");
        setSubmitting(false);
        return;
      }

      setReceipt(data.receipt);
    } catch {
      setErrorMsg("Network error while encrypting your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyTrackingId = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.trackingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`${t.applyModal.titlePrefix}: ${lt(program.title)}`}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-surface)] shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--ehsaas-border)] bg-[var(--ehsaas-emerald-dark)] px-6 py-5 text-white">
          <div className="flex items-start gap-3">
            <EhsaasLogo size="md" className="mt-0.5 hidden sm:inline-flex" />
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                <Lock className="h-3 w-3" />
                <span>{t.applyModal.freeGuarantee}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold leading-snug">{lt(program.title)}</h3>
              <p className="text-xs text-stone-300">{lt(program.organizationName)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application modal"
            className="rounded-xl bg-white/10 p-2 text-stone-100 hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* RECEIPT VIEW AFTER SUCCESSFUL SUBMISSION */}
        {receipt ? (
          <div className="p-6">
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
              <div className="mx-auto flex items-center justify-center gap-3">
                <EhsaasLogo size="lg" />
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ehsaas-emerald)] text-amber-300 shadow-md">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
              </div>
              <h4 className="font-display mt-3 text-2xl font-bold text-[var(--ehsaas-ink)]">
                {t.applyModal.receiptTitle}
              </h4>
              <p className="mt-2 text-sm text-[var(--ehsaas-muted)]">
                {t.applyModal.receiptSubtitle}
              </p>

              {/* Tracking ID Box */}
              <div className="mt-5 rounded-2xl border-2 border-[var(--ehsaas-emerald)] bg-white p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--ehsaas-muted)]">
                  {t.applyModal.trackingIdLabel}
                </div>
                <div className="ltr-token mt-1 text-2xl font-extrabold tracking-widest text-[var(--ehsaas-emerald)]">
                  {receipt.trackingId}
                </div>
                <button
                  type="button"
                  onClick={copyTrackingId}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-[var(--ehsaas-emerald-soft)] px-3.5 py-1.5 text-xs font-bold text-[var(--ehsaas-emerald)] hover:bg-emerald-100"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copied ? t.applyModal.copied : t.applyModal.copyId}</span>
                </button>
              </div>
            </div>

            {/* Masked Receipt Metadata */}
            <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="font-bold text-[var(--ehsaas-muted)]">
                  {t.applyModal.maskedCnicLabel}:
                </span>{" "}
                <span className="ltr-token font-bold text-[var(--ehsaas-ink)]">
                  {receipt.maskedCnic}
                </span>
              </div>
              <div>
                <span className="font-bold text-[var(--ehsaas-muted)]">
                  {t.tracker.maskedPhone}:
                </span>{" "}
                <span className="ltr-token font-bold text-[var(--ehsaas-ink)]">
                  {receipt.maskedPhone}
                </span>
              </div>
              <div className="sm:col-span-2 flex items-center gap-2 text-emerald-800">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span className="font-semibold">{t.applyModal.encryptionNote}</span>
              </div>
            </div>

            {/* Direct Official Partner Follow-up Reference */}
            <div className="mt-4 rounded-2xl border border-amber-300/60 bg-[var(--ehsaas-gold-soft)] p-4 text-xs">
              <div className="font-bold text-[var(--ehsaas-ink)]">
                {t.applyModal.officialFollowupNote}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                <span className="ltr-token font-bold text-[var(--ehsaas-emerald)]">
                  {receipt.helpline}
                </span>
                <a
                  href={receipt.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[var(--ehsaas-emerald)] underline"
                >
                  <span>{receipt.officialPortalUrl}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Actions */}
            <div className="no-print mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ehsaas-border)] px-4 py-2.5 text-xs font-bold text-[var(--ehsaas-ink)] hover:bg-[var(--ehsaas-bg-soft)]"
              >
                <Printer className="h-4 w-4" />
                <span>{t.applyModal.printReceipt}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const last4 = cnic.replace(/\D/g, "").slice(-4);
                  onClose();
                  onJumpToTracker(receipt.trackingId, last4);
                }}
                className="rounded-xl bg-[var(--ehsaas-emerald)] px-5 py-2.5 text-xs font-bold text-white hover:bg-[var(--ehsaas-emerald-dark)]"
              >
                {t.applyModal.trackNow}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[var(--ehsaas-bg-soft)] px-4 py-2.5 text-xs font-bold text-[var(--ehsaas-ink)]"
              >
                {t.applyModal.closeBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6" noValidate>
            {/* 3-Step Indicator */}
            <div className="mb-6 grid grid-cols-3 gap-2">
              {t.applyModal.stepLabels.map((lbl, idx) => {
                const num = (idx + 1) as 1 | 2 | 3;
                const active = step === num;
                const done = step > num;
                return (
                  <div
                    key={lbl}
                    className={`rounded-xl px-3 py-2 text-center text-xs font-bold ${
                      active
                        ? "bg-[var(--ehsaas-emerald)] text-white"
                        : done
                          ? "bg-[var(--ehsaas-emerald-soft)] text-[var(--ehsaas-emerald)]"
                          : "bg-[var(--ehsaas-bg-soft)] text-[var(--ehsaas-muted)]"
                    }`}
                  >
                    {lbl}
                  </div>
                );
              })}
            </div>

            {/* Anti-bot Honeypot Field (invisible to humans) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="ehsaas_website_hp">Website</label>
              <input
                id="ehsaas_website_hp"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {errorMsg && (
              <div
                className="mb-4 flex items-start gap-2 rounded-2xl border border-rose-300 bg-rose-50 p-3.5 text-xs font-semibold text-rose-900"
                role="alert"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 1: CITIZEN IDENTITY */}
            {step === 1 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                    {t.applyModal.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Muhammad Usman Ali"
                    className="mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                    {t.applyModal.cnic} *
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={cnic}
                    onChange={(e) => setCnic(formatCnicInput(e.target.value))}
                    placeholder="35202-1234567-1"
                    className="ltr-token mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                  />
                  <p className="mt-1 text-[11px] text-[var(--ehsaas-muted)]">
                    {t.applyModal.cnicHint}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                    {t.applyModal.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03001234567"
                    className="ltr-token mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                    {t.applyModal.province} *
                  </label>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                  >
                    {PROVINCES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                    {t.applyModal.city} *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Lahore, Karachi, Peshawar"
                    className="mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                    {t.applyModal.monthlyIncome} *
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={monthlyIncome}
                    onChange={(e) => setMonthlyIncome(e.target.value)}
                    placeholder="e.g., 45000"
                    className="ltr-token mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                    {t.applyModal.familyMembers} *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    required
                    value={familyMembers}
                    onChange={(e) => setFamilyMembers(e.target.value)}
                    className="ltr-token mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                    {t.applyModal.email}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="optional@example.com"
                    className="ltr-token mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                  />
                </div>
              </div>
            )}

            {/* STEP 2: DYNAMIC PROGRAM-SPECIFIC FIELDS */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-[var(--ehsaas-emerald)]/20 bg-[var(--ehsaas-emerald-soft)]/60 p-4 text-xs">
                  <div className="font-bold text-[var(--ehsaas-emerald)]">
                    {t.applyModal.programRequirementsTitle}
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 ps-4 text-[var(--ehsaas-ink)]">
                    {program.eligibilityCriteria.map((c, idx) => (
                      <li key={idx}>{lt(c)}</li>
                    ))}
                  </ul>
                </div>

                {program.customFields.map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-[var(--ehsaas-ink)]">
                      {lt(field.label)} {field.required ? "*" : ""}
                    </label>
                    {field.type === "select" && field.options ? (
                      <select
                        required={field.required}
                        value={customAnswers[field.key] || ""}
                        onChange={(e) =>
                          setCustomAnswers((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                      >
                        <option value="">{lt(field.placeholder)}</option>
                        {field.options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {lt(opt.label)}
                          </option>
                        ))}
                      </select>
                    ) : field.type === "textarea" ? (
                      <textarea
                        rows={3}
                        required={field.required}
                        value={customAnswers[field.key] || ""}
                        onChange={(e) =>
                          setCustomAnswers((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        placeholder={lt(field.placeholder)}
                        className="mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                      />
                    ) : (
                      <input
                        type={field.type === "number" ? "number" : "text"}
                        required={field.required}
                        value={customAnswers[field.key] || ""}
                        onChange={(e) =>
                          setCustomAnswers((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        placeholder={lt(field.placeholder)}
                        className="mt-1.5 w-full rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-sm text-[var(--ehsaas-ink)]"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* STEP 3: DOCUMENTS CHECKLIST, MAGIC-BYTE UPLOAD & CONSENT */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-bold text-[var(--ehsaas-ink)]">
                    {t.applyModal.documentsChecklistTitle}
                  </h4>
                  <div className="mt-2.5 space-y-2">
                    {program.requiredDocuments.map((doc) => {
                      const checked = checkedDocs.includes(doc.id);
                      return (
                        <label
                          key={doc.id}
                          className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] px-3.5 py-2.5 text-xs"
                        >
                          <span className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) =>
                                setCheckedDocs((prev) =>
                                  e.target.checked
                                    ? [...prev, doc.id]
                                    : prev.filter((item) => item !== doc.id)
                                )
                              }
                              className="h-4 w-4 accent-[var(--ehsaas-emerald)]"
                            />
                            <span className="font-semibold text-[var(--ehsaas-ink)]">
                              {lt(doc.label)}
                            </span>
                          </span>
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
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Safe Document Uploader */}
                <div className="rounded-2xl border-2 border-dashed border-[var(--ehsaas-emerald)]/35 bg-[var(--ehsaas-emerald-soft)]/40 p-4">
                  <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 text-center">
                    <Upload className="h-6 w-6 text-[var(--ehsaas-emerald)]" />
                    <span className="text-xs font-bold text-[var(--ehsaas-ink)]">
                      {t.applyModal.uploadLabel}
                    </span>
                    <span className="text-[11px] text-[var(--ehsaas-muted)]">
                      {t.applyModal.uploadHint}
                    </span>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                      onChange={handleFilePick}
                      className="sr-only"
                    />
                  </label>
                  {files.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {files.map((f, idx) => (
                        <li
                          key={`${f.name}-${idx}`}
                          className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5 text-xs"
                        >
                          <span className="ltr-token truncate font-semibold text-[var(--ehsaas-ink)]">
                            {f.name} ({(f.size / 1024).toFixed(0)} KB)
                          </span>
                          <button
                            type="button"
                            onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                            aria-label="Remove file"
                            className="text-rose-700 hover:text-rose-900"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Explicit Privacy & Zero-Fee Consents */}
                <div className="space-y-3 rounded-2xl border border-[var(--ehsaas-border)] bg-[var(--ehsaas-bg)] p-4 text-xs">
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--ehsaas-emerald)]"
                    />
                    <span className="leading-relaxed text-[var(--ehsaas-ink)]">
                      {t.applyModal.privacyConsent}
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={zeroFeeAck}
                      onChange={(e) => setZeroFeeAck(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--ehsaas-emerald)]"
                    />
                    <span className="font-semibold leading-relaxed text-[var(--ehsaas-emerald)]">
                      {t.applyModal.zeroFeeAck}
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--ehsaas-border)] pt-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setStep((s) => (s === 3 ? 2 : 1));
                  }}
                  className="rounded-xl border border-[var(--ehsaas-border)] px-5 py-2.5 text-xs font-bold text-[var(--ehsaas-ink)] hover:bg-[var(--ehsaas-bg-soft)]"
                >
                  {t.applyModal.prevStep}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-[var(--ehsaas-border)] px-5 py-2.5 text-xs font-bold text-[var(--ehsaas-muted)]"
                >
                  {t.applyModal.closeBtn}
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (step === 1 && validateStep1()) setStep(2);
                    else if (step === 2 && validateStep2()) setStep(3);
                  }}
                  className="rounded-xl bg-[var(--ehsaas-emerald)] px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[var(--ehsaas-emerald-dark)]"
                >
                  {t.applyModal.nextStep}
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--ehsaas-emerald)] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[var(--ehsaas-emerald-dark)] disabled:opacity-60"
                >
                  <Lock className="h-4 w-4 text-amber-300" />
                  <span>{submitting ? t.applyModal.submittingBtn : t.applyModal.submitBtn}</span>
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
