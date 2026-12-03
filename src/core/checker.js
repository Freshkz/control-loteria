// Lógica pura de control de cartones: no sabe nada de React ni de dónde se guardan los datos.

/** Resultado de un sorteo para un cartón. */
export const PRIZE = {
  WIN: "win", // premio seguro
  MAYBE: "maybe", // depende del resultado general (ej. Rekino con 14)
  NONE: "none",
  PENDING: "pending", // todavía no se cargaron los números de ese sorteo
};

/**
 * Valida una lista de números contra el rango del juego.
 * @returns {string|null} mensaje de error o null si está bien
 */
export function validateNumbers(numbers, { count, min, max }) {
  if (numbers.some((n) => !Number.isInteger(n) || n < min || n > max)) {
    return `Los números van del ${min} al ${max}.`;
  }
  if (new Set(numbers).size !== numbers.length) return "Hay números repetidos.";
  if (numbers.length !== count) return `Tienen que ser ${count} números (hay ${numbers.length}).`;
  return null;
}

/**
 * Compara un cartón contra un sorteo.
 * @param {number[]} ticketNumbers
 * @param {number[]|undefined} drawnNumbers  números que salieron (undefined = sin cargar)
 * @param {object} draw  definición del sorteo en el catálogo (games.js)
 */
export function checkDraw(ticketNumbers, drawnNumbers, draw) {
  if (!drawnNumbers || drawnNumbers.length !== draw.drawSize) {
    return { drawId: draw.id, hits: [], count: 0, prize: PRIZE.PENDING };
  }
  const drawn = new Set(drawnNumbers);
  const hits = ticketNumbers.filter((n) => drawn.has(n));
  const count = hits.length;
  let prize = PRIZE.NONE;
  if (draw.prizeHits.includes(count)) prize = PRIZE.WIN;
  else if (draw.maybeHits?.includes(count)) prize = PRIZE.MAYBE;
  return { drawId: draw.id, hits, count, prize };
}

/**
 * Controla un cartón contra todos los sorteos del juego.
 * @param {object} game  juego del catálogo
 * @param {number[]} ticketNumbers
 * @param {Record<string, number[]>} results  números cargados por id de sorteo
 */
export function checkTicket(game, ticketNumbers, results) {
  return game.draws.map((draw) => checkDraw(ticketNumbers, results[draw.id], draw));
}

/** Resumen de varios controles: el mejor estado encontrado. */
export function bestPrize(checks) {
  const order = [PRIZE.WIN, PRIZE.MAYBE, PRIZE.NONE, PRIZE.PENDING];
  return order.find((p) => checks.some((c) => c.prize === p)) ?? PRIZE.PENDING;
}
