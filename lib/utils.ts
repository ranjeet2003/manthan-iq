import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** ₹4,999 style price formatting */
export function formatPrice(value: number) {
  if (value === 0) return "निःशुल्क";
  return inrFormatter.format(value);
}

export function discountPercent(price: number, salePrice: number) {
  if (!price || salePrice >= price) return 0;
  return Math.round(((price - salePrice) / price) * 100);
}

const hiMonths = [
  "जनवरी",
  "फ़रवरी",
  "मार्च",
  "अप्रैल",
  "मई",
  "जून",
  "जुलाई",
  "अगस्त",
  "सितंबर",
  "अक्टूबर",
  "नवंबर",
  "दिसंबर",
];

/**
 * Formats an ISO date (YYYY-MM-DD) as "12 दिसंबर 2026".
 * Parsed manually so output is identical on server and client (no TZ drift).
 */
export function formatDateHi(iso: string, withYear = true) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return withYear ? `${d} ${hiMonths[m - 1]} ${y}` : `${d} ${hiMonths[m - 1]}`;
}

const devanagariDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

/** 12 → "१२" — used for decorative numerals */
export function toDevanagariDigits(value: number | string) {
  return String(value).replace(/\d/g, (d) => devanagariDigits[Number(d)]);
}

/** Normalises text for client-side search (case + whitespace insensitive). */
export function normalize(text: string) {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}
