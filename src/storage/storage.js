// Único punto de acceso a los datos guardados.
// Hoy: localStorage del navegador (los datos quedan en ESE dispositivo).
// TODO(escala): para compartir cartones entre la PC y los celulares, reemplazar estas funciones
// por llamadas a una API (ej. Cloudflare Worker + D1). La UI no cambia porque solo usa esta interfaz.

const KEY = "control-loteria:v1";

function readAll() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return { tickets: data?.tickets ?? [], results: data?.results ?? {} };
  } catch {
    return { tickets: [], results: {} };
  }
}

function writeAll(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

/** @returns {{id:string, gameId:string, label:string, numbers:number[]}[]} */
export function loadTickets() {
  return readAll().tickets;
}

export function saveTickets(tickets) {
  writeAll({ ...readAll(), tickets });
}

/** @returns {Record<string, Record<string, number[]>>} resultados por juego y por sorteo */
export function loadResults() {
  return readAll().results;
}

export function saveResults(results) {
  writeAll({ ...readAll(), results });
}
