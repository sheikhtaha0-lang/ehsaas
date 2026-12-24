import { z } from "zod";

/**
 * Neutralizes HTML tags, script URI schemes, null bytes, and bidirectional spoofing characters.
 */
export function sanitizeText(value: string): string {
  return value
    .replace(/\0/g, "")
    .replace(/[\u202A-\u202E\u2066-\u2069]/g, "")
    .replace(/<[^>]*>?/gm, "")
    .replace(/javascript:/gi, "")
    .replace(/data:text\/html/gi, "")
    .trim();
}

export const CNIC_REGEX = /^\d{5}-\d{7}-\d$/;
export const PK_PHONE_REGEX = /^(?:\+92|0)3\d{9}$/;
export const TRACKING_ID_REGEX = /^EHS-\d{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

export const PROVINCES = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Islamabad (ICT)",
  "Azad Kashmir (AJK)",
  "Gilgit-Baltistan",
] as const;

export const applicationPayloadSchema = z.object({
  programId: z.string().min(2).max(80).transform(sanitizeText),
  categoryId: z.string().min(2).max(60).transform(sanitizeText),
  subOptionId: z.string().min(2).max(60).transform(sanitizeText),
  fullName: z
    .string()
    .min(3, "Full name must be at least 3 characters.")
    .max(100)
    .transform(sanitizeText),
  cnic: z
    .string()
    .regex(CNIC_REGEX, "Enter a valid 13-digit Pakistani CNIC (e.g., 35202-1234567-1)."),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => PK_PHONE_REGEX.test(v), {
      message: "Enter a valid Pakistani mobile number (e.g., 03001234567 or +923001234567).",
    }),
  email: z
    .string()
    .max(120)
    .optional()
    .transform((v) => (v ? sanitizeText(v) : ""))
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: "Enter a valid email address.",
    }),
  province: z.enum(PROVINCES),
  city: z.string().min(2).max(80).transform(sanitizeText),
  monthlyIncomePkr: z.coerce
    .number()
    .int()
    .min(0)
    .max(5_000_000),
  familyMembers: z.coerce.number().int().min(1).max(30),
  customAnswers: z
    .record(z.string().max(80), z.string().max(1200).transform(sanitizeText))
    .default({}),
  checkedDocuments: z.array(z.string().max(120).transform(sanitizeText)).default([]),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: "You must accept the Data Privacy & Encryption consent." }),
  }),
  zeroFeeAck: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you understand this application is 100% free." }),
  }),
  // Anti-bot honeypot: real users never see or fill this field
  website: z
    .string()
    .max(0, "Automated submission blocked.")
    .optional()
    .default(""),
  formStartedAt: z.coerce.number().int().optional(),
});

export const trackLookupSchema = z.object({
  trackingId: z
    .string()
    .transform((v) => v.trim().toUpperCase())
    .refine((v) => TRACKING_ID_REGEX.test(v), {
      message: "Invalid Tracking ID format (expected EHS-YYYY-XXXX-XXXX).",
    }),
  cnicLast4: z
    .string()
    .regex(/^\d{4}$/, "Enter the last 4 digits of your CNIC."),
});

export const ngoRegisterSchema = z.object({
  organizationName: z.string().min(3).max(140).transform(sanitizeText),
  registrationAuthority: z.enum(["PCP", "SECP", "SocialWelfare", "TrustAct", "GovtAgency"]),
  registrationNumber: z.string().min(3).max(80).transform(sanitizeText),
  officialWebsite: z
    .string()
    .url("Enter a valid https:// official website URL.")
    .refine((u) => u.startsWith("https://"), {
      message: "Official website must use HTTPS.",
    }),
  helpline: z.string().min(3).max(40).transform(sanitizeText),
  headOfficeCity: z.string().min(2).max(80).transform(sanitizeText),
  contactEmail: z.string().email("Enter a valid official contact email.").max(120),
  reliefCategories: z.array(z.string().max(60).transform(sanitizeText)).min(1),
  summary: z.string().min(20).max(1200).transform(sanitizeText),
  website: z.string().max(0).optional().default(""),
});

export type ApplicationPayload = z.infer<typeof applicationPayloadSchema>;
export type TrackLookupPayload = z.infer<typeof trackLookupSchema>;
export type NgoRegisterPayload = z.infer<typeof ngoRegisterSchema>;
