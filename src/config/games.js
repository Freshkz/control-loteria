// Catálogo de juegos: TODAS las reglas viven acá, no en el código ni en la UI.
// Para sumar un juego nuevo (ej. Quini 6) se agrega una entrada; el comparador no cambia.
//
// Cada juego:
//   pick:   cuántos números tiene un cartón y su rango (min..max inclusive).
//   draws:  sorteos/modalidades que se controlan con ESE mismo cartón.
//     drawSize:    cuántos números salen en ese sorteo.
//     prizeHits:   cantidades de aciertos que cobran premio seguro.
//     maybeHits:   aciertos que cobran solo según el resultado general (se marcan "posible premio").
//     maybeNote:   explicación para el usuario de cuándo cobra un "posible premio".
//
// Fuentes consultadas (2026-12): reglamentos y resultados publicados de Lotería de la Ciudad
// (Loto 5 Plus) e IPLyC Buenos Aires (Telekino/Rekino). Verificar ante cambios de reglamento.

export const GAMES = [
  {
    id: "loto5plus",
    name: "Loto 5 Plus",
    pick: { count: 5, min: 0, max: 36 },
    draws: [
      {
        id: "loto5plus",
        name: "Loto 5 Plus",
        drawSize: 5,
        prizeHits: [5, 4, 3],
      },
    ],
  },
  {
    id: "telekino",
    name: "Telekino",
    pick: { count: 15, min: 1, max: 25 },
    draws: [
      {
        id: "telekino",
        name: "Telekino",
        drawSize: 15,
        prizeHits: [15, 14, 13, 12, 11],
      },
      {
        id: "rekino",
        name: "Rekino",
        drawSize: 15,
        prizeHits: [15],
        maybeHits: [14],
        maybeNote: "Con 14 cobra solo si nadie acertó 15 en el Rekino.",
      },
    ],
  },
];

export function getGame(gameId) {
  const game = GAMES.find((g) => g.id === gameId);
  if (!game) throw new Error(`Juego desconocido: ${gameId}`);
  return game;
}
