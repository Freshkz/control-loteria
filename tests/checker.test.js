import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { getGame } from "../src/config/games.js";
import { checkJugada, PRIZE, validateNumbers } from "../src/core/checker.js";

// Copia fija de resultados oficiales reales (para que los tests no cambien con cada sorteo).
const results = JSON.parse(readFileSync(new URL("./fixtures/results.sample.json", import.meta.url)));
const drawOf = (gameId, sorteo) => results.games[gameId].draws.find((d) => d.sorteo === sorteo);

const loto5 = getGame("loto5plus");
const telekino = getGame("telekino");

test("Loto 5 Plus 1472: 4 aciertos cobra el monto oficial por ganador", () => {
  const r = checkJugada(loto5, { numbers: [20, 24, 29, 34, 0] }, drawOf("loto5plus", 1472));
  assert.equal(r.parts[0].count, 4);
  assert.equal(r.parts[0].prize, PRIZE.WIN);
  assert.equal(r.total, 828_846);
  assert.equal(r.won, true);
});

test("Loto 5 Plus: 2 aciertos no cobra", () => {
  const r = checkJugada(loto5, { numbers: [20, 24, 1, 2, 3] }, drawOf("loto5plus", 1472));
  assert.equal(r.parts[0].prize, PRIZE.NONE);
  assert.equal(r.won, false);
});

test("Telekino 2456: 12 aciertos cobra; Rekino con 13 no cobra", () => {
  // 12 del Telekino (1,4,6,7,8,9,12,13,14,15,19,21) + 3 que no salieron (2,3,5).
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 19, 21];
  const r = checkJugada(telekino, { numbers }, drawOf("telekino", 2456));
  const [tk, rk] = r.parts;
  assert.equal(tk.count, 12);
  assert.equal(tk.amount, 18_896);
  assert.equal(rk.name, "Rekino");
  assert.equal(rk.prize, PRIZE.NONE);
});

test("Telekino 2456: 11 aciertos ya no cobra", () => {
  const numbers = [1, 4, 6, 7, 8, 9, 12, 13, 14, 15, 19, 2, 3, 5, 10];
  const r = checkJugada(telekino, { numbers }, drawOf("telekino", 2456));
  assert.equal(r.parts[0].count, 11);
  assert.equal(r.parts[0].prize, PRIZE.NONE);
});

test("Telekino: premio por número de cartón", () => {
  const r = checkJugada(telekino, { numbers: [3, 5, 8, 9, 10, 11, 16, 17, 18, 20, 22, 23, 24, 25, 2], carton: "362017" }, drawOf("telekino", 2456));
  assert.equal(r.carton, 3_000_000);
  assert.equal(r.won, true);
});

test("Validación", () => {
  assert.equal(validateNumbers([0, 7, 14, 21, 36], loto5.pick), null);
  assert.match(validateNumbers([0, 7, 14, 21, 37], loto5.pick), /del 0 al 36/);
  assert.match(validateNumbers([1, 2, 3], loto5.pick), /5 números/);
});
