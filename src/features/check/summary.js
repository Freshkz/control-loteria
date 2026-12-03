import { bestPrize, checkTicket, PRIZE } from "../../core/checker.js";

/** Estado general del juego para Freshito: qué tiene que hacer el usuario o qué salió. */
export function summarize(game, tickets, results) {
  if (tickets.length === 0) {
    return { state: "idle", title: "Sin cartones", message: "Empezá cargando un cartón." };
  }
  const best = bestPrize(tickets.flatMap((t) => checkTicket(game, t.numbers, results)));
  const n = tickets.length;
  const cartones = `${n} cartón${n === 1 ? "" : "es"}`;
  switch (best) {
    case PRIZE.WIN:
      return { state: "celebrate", title: "¡Hay premio!", message: "Mirá los cartones marcados en verde." };
    case PRIZE.MAYBE:
      return { state: "warning", title: "Posible premio", message: "Revisá la nota del cartón marcado." };
    case PRIZE.NONE:
      return { state: "ready", title: "Sin premio esta vez", message: `Controlé ${cartones}.` };
    default:
      return { state: "processing", title: "Esperando el sorteo", message: `Cargá los números que salieron para controlar ${cartones}.` };
  }
}
