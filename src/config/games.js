// Catálogo de juegos: reglas de cada uno. Los premios y montos reales salen de los
// resultados oficiales (public/data/results.json); acá queda lo que no cambia por sorteo.
//
//   pick:   cuántos números tiene una jugada y su rango.
//   parts:  sorteos que se controlan con la misma jugada (Telekino → Telekino + Rekino).
//     prizeHits: aciertos que cobran según el reglamento (respaldo si falta la tabla oficial).
//   carton: true si el cartón tiene número propio que puede salir premiado.
//   accent: color del juego en la interfaz.

export const GAMES = [
  {
    id: "loto5plus",
    name: "Loto 5 Plus",
    schedule: "Sábados 22:30",
    accent: "#ffd60a",
    pick: { count: 5, min: 0, max: 36 },
    parts: [{ id: "loto5plus", name: "Loto 5 Plus", prizeHits: [5, 4, 3] }],
    carton: false,
  },
  {
    id: "telekino",
    name: "Telekino",
    schedule: "Domingos 16:30",
    accent: "#3ce8a0",
    pick: { count: 15, min: 1, max: 25 },
    parts: [
      { id: "telekino", name: "Telekino", prizeHits: [15, 14, 13, 12] },
      { id: "rekino", name: "Rekino", prizeHits: [15, 14] },
    ],
    carton: true,
  },
];

export function getGame(gameId) {
  const game = GAMES.find((g) => g.id === gameId);
  if (!game) throw new Error(`Juego desconocido: ${gameId}`);
  return game;
}
