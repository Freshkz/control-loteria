// Jugadas guardadas en el navegador de cada dispositivo.
// TODO(escala): para compartir jugadas entre celulares, reemplazar por una API con cuentas.
// La UI solo usa loadJugadas/saveJugadas, así que el cambio queda acá.

const KEY = "control-loteria:v2";
const LEGACY_KEY = "control-loteria:v1"; // versión anterior (cartones con "label")

/** @returns {{id:string, gameId:string, owner:string, numbers:number[], carton?:string}[]} */
export function loadJugadas() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return JSON.parse(saved);
    const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY));
    return (legacy?.tickets ?? []).map((t) => ({ id: t.id, gameId: t.gameId, owner: t.label, numbers: t.numbers }));
  } catch {
    return [];
  }
}

export function saveJugadas(jugadas) {
  localStorage.setItem(KEY, JSON.stringify(jugadas));
}
