// Formatos de pantalla (es-AR).

const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
const longDate = new Intl.DateTimeFormat("es-AR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });

export const formatMoney = (n) => money.format(n);
export const formatNumber = (n) => String(n).padStart(2, "0");
/** "2026-11-29" → "domingo, 29 de noviembre" */
export const formatLongDate = (iso) => {
  const text = longDate.format(new Date(`${iso}T00:00:00Z`));
  return text.charAt(0).toUpperCase() + text.slice(1);
};
/** "2026-11-29" → "29/11/2026" */
export const formatShortDate = (iso) => shortDate.format(new Date(`${iso}T00:00:00Z`));

export const numberRange = (min, max) => Array.from({ length: max - min + 1 }, (_, i) => min + i);

/** Texto libre ("3 07, 12-25") → números únicos, ordenados, dentro del rango y hasta `count`. */
export function parseNumbers(text, { min, max, count }) {
  const found = (text.match(/\d+/g) ?? []).map(Number).filter((n) => n >= min && n <= max);
  return [...new Set(found)].slice(0, count).sort((a, b) => a - b);
}
