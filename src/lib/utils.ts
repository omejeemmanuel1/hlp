import { clsx, type ClassValue } from "clsx";

/**
 * Utility to merge Tailwind class names conditionally.
 * Usage: cn("base-class", condition && "conditional-class", { "object-class": true })
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format a number with locale-aware thousand separators.
 * Usage: formatNumber(1000) → "1,000"
 */
export function formatNumber(value: number, locale = "en-US"): string {
  return new Intl.NumberFormat(locale).format(value);
}

/**
 * Format a currency value.
 * Usage: formatCurrency(10000, "USD") → "$10,000"
 */
export function formatCurrency(
  value: number,
  currency = "USD",
  locale = "en-US"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
