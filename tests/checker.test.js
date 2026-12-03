import assert from "node:assert/strict";
import { test } from "node:test";
import { getGame } from "../src/config/games.js";
import { bestPrize, checkTicket, PRIZE, validateNumbers } from "../src/core/checker.js";

const telekino = getGame("telekino");
const loto5 = getGame("loto5plus");
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

test("Loto 5 Plus: 3 aciertos cobra, 2 no", () => {
  const ticket = [0, 7, 14, 21, 36];
  const [win] = checkTicket(loto5, ticket, { loto5plus: [0, 7, 14, 30, 31] });
  assert.equal(win.count, 3);
  assert.deepEqual(win.hits, [0, 7, 14]);
  assert.equal(win.prize, PRIZE.WIN);

  const [none] = checkTicket(loto5, ticket, { loto5plus: [0, 7, 29, 30, 31] });
  assert.equal(none.prize, PRIZE.NONE);
});

test("Telekino cobra desde 11; Rekino con 14 es posible premio", () => {
  const ticket = range(1, 15);
  const results = {
    telekino: [...range(1, 11), 21, 22, 23, 24], // 11 aciertos
    rekino: [...range(1, 14), 25], // 14 aciertos
  };
  const [tk, rk] = checkTicket(telekino, ticket, results);
  assert.equal(tk.count, 11);
  assert.equal(tk.prize, PRIZE.WIN);
  assert.equal(rk.count, 14);
  assert.equal(rk.prize, PRIZE.MAYBE);
  assert.equal(bestPrize([tk, rk]), PRIZE.WIN);
});

test("Sorteo sin cargar queda pendiente", () => {
  const [tk, rk] = checkTicket(telekino, range(1, 15), { telekino: range(1, 15) });
  assert.equal(tk.prize, PRIZE.WIN);
  assert.equal(rk.prize, PRIZE.PENDING);
});

test("Validación de cartones", () => {
  assert.equal(validateNumbers([0, 7, 14, 21, 36], loto5.pick), null);
  assert.match(validateNumbers([0, 7, 14, 21, 37], loto5.pick), /del 0 al 36/);
  assert.match(validateNumbers([1, 1, 2, 3, 4], loto5.pick), /repetidos/);
  assert.match(validateNumbers([1, 2, 3], loto5.pick), /5 números/);
});
