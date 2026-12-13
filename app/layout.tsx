import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Noto_Serif_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { Toaster } from "@/components/ui/toaster";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

const devanagariSerif = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-devanagari-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Manthan IQ — UPPCS, RO/ARO, PET, TGT/PGT की हिंदी माध्यम तैयारी",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "UPPCS",
    "RO ARO",
    "UPSSSC PET",
    "BEO",
    "TGT PGT",
    "Super TET",
    "हिंदी माध्यम",
    "करंट अफ़ेयर्स",
    "टेस्ट सीरीज़",
    "Manthan IQ",
  ],
  category: "education",
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: "Manthan IQ — हिंदी माध्यम में प्रतियोगी परीक्षा की तैयारी",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Manthan IQ — हिंदी माध्यम में प्रतियोगी परीक्षा की तैयारी",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#142B45",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hi"
      className={`${jakarta.variable} ${devanagari.variable} ${devanagariSerif.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-btn bg-navy-900 px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          मुख्य सामग्री पर जाएँ
        </a>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
