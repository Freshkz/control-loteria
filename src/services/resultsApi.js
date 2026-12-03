// Resultados oficiales: los publica el robot (scraper/ + GitHub Actions) junto a la página.
// TODO(escala): si algún día hay backend propio, cambiar solo esta URL / función.

const RESULTS_URL = `${import.meta.env.BASE_URL}data/results.json`;

/** @returns {Promise<{updatedAt: string, games: Record<string, {draws: object[]}>}>} */
export async function fetchResults() {
  const res = await fetch(RESULTS_URL, { cache: "no-cache" });
  if (!res.ok) throw new Error(`No se pudieron cargar los resultados (${res.status})`);
  return res.json();
}
