import { useEffect, useState } from "react";
import { loadResults, loadTickets, saveResults, saveTickets } from "../storage/storage.js";

/** Estado de la app (cartones + resultados) sincronizado con el almacenamiento. */
export function useLotteryData() {
  const [tickets, setTickets] = useState(loadTickets);
  const [results, setResults] = useState(loadResults);

  useEffect(() => saveTickets(tickets), [tickets]);
  useEffect(() => saveResults(results), [results]);

  return {
    tickets,
    results,
    addTicket: (gameId, label, numbers) =>
      setTickets((ts) => [...ts, { id: crypto.randomUUID(), gameId, label, numbers }]),
    removeTicket: (id) => setTickets((ts) => ts.filter((t) => t.id !== id)),
    setDrawResult: (gameId, drawId, numbers) =>
      setResults((rs) => ({ ...rs, [gameId]: { ...rs[gameId], [drawId]: numbers } })),
    clearResults: (gameId) => setResults((rs) => ({ ...rs, [gameId]: {} })),
  };
}
