import { useCallback, useEffect, useState } from "react";
import { fetchResults } from "../services/resultsApi.js";

/** Carga los resultados oficiales. status: loading | ready | error */
export function useResults() {
  const [state, setState] = useState({ status: "loading", data: null, error: null });

  const load = useCallback(() => {
    setState((s) => ({ ...s, status: "loading" }));
    fetchResults()
      .then((data) => setState({ status: "ready", data, error: null }))
      .catch((error) => setState({ status: "error", data: null, error }));
  }, []);

  useEffect(load, [load]);

  /** Sorteos de un juego, del más nuevo al más viejo. */
  const drawsOf = (gameId) => state.data?.games?.[gameId]?.draws ?? [];

  return { ...state, drawsOf, reload: load };
}
