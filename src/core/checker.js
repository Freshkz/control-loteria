// Motor de control: compara una jugada contra un sorteo oficial. Puro (sin React ni storage).

export const PRIZE = { WIN: "win", NONE: "none" };

/**
 * Valida los números de una jugada.
 * @returns {string|null} mensaje de error o null si está bien
 */
export function validateNumbers(numbers, { count, min, max }) {
  if (numbers.some((n) => !Number.isInteger(n) || n < min || n > max)) return `Los números van del ${min} al ${max}.`;
  if (new Set(numbers).size !== numbers.length) return "Hay números repetidos.";
  if (numbers.length !== count) return `Tienen que ser ${count} números (hay ${numbers.length}).`;
  return null;
}

/**
 * Controla una jugada contra una parte del sorteo (ej. el Rekino).
 * La tabla oficial manda: si la categoría de esos aciertos tuvo ganadores, cobra ese monto.
 * Sin tabla oficial (todavía no publicada) se usa el reglamento y el monto queda sin confirmar.
 */
export function checkPart(numbers, part, rules) {
  const drawn = new Set(part.numbers);
  const hits = numbers.filter((n) => drawn.has(n));
  const count = hits.length;
  const category = part.prizes?.find((p) => p.hits === count);
  const hasTable = Boolean(part.prizes?.length);

  let prize = PRIZE.NONE;
  let amount = null;
  if (category) {
    prize = PRIZE.WIN;
    // Categoría vacante pero la jugada acertó: el monto lo confirma la agencia.
    amount = category.winners > 0 ? category.perWinner : null;
  } else if (!hasTable && rules.prizeHits.includes(count)) {
    prize = PRIZE.WIN;
  }
  return { partId: rules.id, name: rules.name, hits, count, prize, amount };
}

/** Premio por número de cartón (Telekino). */
export function checkCarton(carton, cartonPrizes) {
  if (!carton || !cartonPrizes) return null;
  return cartonPrizes.cartones.includes(Number(carton)) ? cartonPrizes.amount : null;
}

/**
 * Controla una jugada completa contra un sorteo.
 * @returns {{parts: object[], carton: number|null, won: boolean, total: number, unconfirmed: boolean}}
 */
export function checkJugada(game, jugada, draw) {
  const parts = game.parts
    .filter((rules) => draw.parts[rules.id])
    .map((rules) => checkPart(jugada.numbers, draw.parts[rules.id], rules));
  const carton = game.carton ? checkCarton(jugada.carton, draw.cartonPrizes) : null;
  const winners = parts.filter((p) => p.prize === PRIZE.WIN);
  return {
    parts,
    carton,
    won: winners.length > 0 || carton !== null,
    total: winners.reduce((sum, p) => sum + (p.amount ?? 0), 0) + (carton ?? 0),
    unconfirmed: winners.some((p) => p.amount === null),
  };
}
