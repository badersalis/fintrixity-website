/** Formats a USD amount with a true minus sign, e.g. −$1,234. */
export function usd(value: number, decimals = 0): string {
  const abs = Math.abs(value).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return `${value < 0 ? "−" : ""}$${abs}`;
}

/** Thousands to a short label, e.g. 180 → "$180k", 1500 → "$1.5M". */
export function shortK(thousands: number): string {
  if (thousands >= 1000) return `$${(thousands / 1000).toFixed(thousands >= 10000 ? 0 : 1)}M`;
  return `$${Math.round(thousands)}k`;
}

export function signedPercent(value: number): string {
  return `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(1)}%`;
}

export function signedMonths(value: number): string {
  return `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(1)} mo`;
}

/** Formats a KPI value for display; used by the server render and the count-up. */
export function kpiValue(value: number, kind: "usd" | "months"): string {
  return kind === "months" ? `${value.toFixed(1)} mo` : usd(Math.round(value));
}

export const currencySymbol = { USD: "$", EUR: "€", GBP: "£" } as const;
