import type { Metadata } from "next";
import {
  Fraunces,
  Plus_Jakarta_Sans,
  Noto_Naskh_Arabic,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import { LocaleProvider } from "@/context/LocaleContext";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const notoNaskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-urdu-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const notoNastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-urdu-display",
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ehsaas (احساس) — Unified Pakistan Citizen Relief Hub",
  description:
    "Discover, compare, and apply safely for verified Pakistani Government relief schemes and PCP-certified NGOs — Education, Student Loans, Fee Waivers, Healthcare, Ration, Housing & more in English and Urdu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-font-scale="md"
      data-contrast="normal"
      className={`${fraunces.variable} ${plusJakarta.variable} ${notoNaskh.variable} ${notoNastaliq.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased selection:bg-emerald-900 selection:text-amber-100">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
