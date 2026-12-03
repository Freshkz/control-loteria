// Utilidades de números de lotería (puras, sin UI).

/** "07" en vez de "7": así se leen en los cartones. */
export function formatNumber(n) {
  return String(n).padStart(2, "0");
}

/** Lista ordenada de números del rango [min, max]. */
export function numberRange(min, max) {
  return Array.from({ length: max - min + 1 }, (_, i) => min + i);
}

/**
 * Convierte texto libre ("3 07, 12-25") en números únicos, ordenados y dentro del rango.
 * Ignora lo que no sea número; corta en `limit`.
 */
export function parseNumbers(text, { min, max, count: limit }) {
  const found = (text.match(/\d+/g) ?? []).map(Number).filter((n) => n >= min && n <= max);
  return [...new Set(found)].slice(0, limit).sort((a, b) => a - b);
}
