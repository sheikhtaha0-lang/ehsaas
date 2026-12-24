# Ehsaas (احساس) — Unified Pakistan Citizen Relief Hub

A bilingual (**English LTR + Urdu RTL**), security-hardened unified citizen relief web platform uniting **verified Government of Pakistan schemes** and **PCP-certified Pakistani NGOs** under one accessible portal.

## Key Features
- **4-Step Guided Relief Discovery:** Select a Relief Category (*Education, Healthcare, Food & Ration, Financial Aid & Zakat, Housing & Shelter, Disaster & Emergency, Women/Orphans & Youth Skills, Disability & Senior Care*) → pick a specific option (e.g., *Student Loan*, *Tuition Fee Waiver*) → compare matching verified Government schemes & Pakistani NGOs side-by-side → submit a tailored program-specific application.
- **True Bilingual English (LTR) + Urdu (RTL):** Instant switcher (`English | اردو`) with **Noto Nastaliq Urdu** headings, **Noto Naskh Arabic** body/form readability, mirrored layouts, and LTR isolation for CNICs, phone numbers, PKR amounts, and Tracking IDs.
- **16-Second Studio Explainer Video:** Embedded 1080p web-optimized overview with mastered audio (`-14 LUFS`) and switchable English & Urdu captions.
- **60-Second Smart Eligibility Finder & Verified Organization Directory:** No-login matching across 18 verified institutions (*BISP, HEC, PEEF, NBP, PMYP, Sehat Sahulat, Pakistan Bait-ul-Mal, Ihsan Trust, Akhuwat, Alkhidmat, TCF, Saylani, Edhi, Indus Hospital, Shaukat Khanum, Rizq, HANDS, NOWPDP*).
- **Inclusive Accessibility:** Voice read-aloud (`Listen / سنیں`), `A- / A / A+` font scaling, WCAG AAA High-Contrast mode, and anti-scam zero-fee banners.

## Security Protocols
- **AES-256-GCM** field-level encryption for CNICs and citizen PII at rest + **HMAC-SHA256** blind indexing.
- **OWASP Security Headers:** Strict `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, and `Cache-Control: no-store` on API routes.
- **Signed Double-Submit CSRF**, sliding-window per-IP rate limiting, anti-bot honeypot + timing guard, Zod XSS sanitization, binary **Magic-Byte** document upload verification, dual-factor tracking (`Tracking ID + Last 4 CNIC`), and citizen **Right-to-Erasure**.

## Local Development

```bash
npm install
npm run dev
npm run test:security
npm run build
```

## Production Environment Variables (Vercel)
Set these encrypted secrets in your Vercel project settings for deterministic cross-instance encryption:
- `EHSAAS_MASTER_KEY`
- `EHSAAS_HMAC_SECRET`
- `EHSAAS_CSRF_SECRET`
