import { useEffect, useState } from "react";
import { loadJugadas, saveJugadas } from "../storage/storage.js";

/** Jugadas guardadas (sincronizadas con el almacenamiento del dispositivo). */
export function useJugadas() {
  const [jugadas, setJugadas] = useState(loadJugadas);
  useEffect(() => saveJugadas(jugadas), [jugadas]);

  return {
    jugadas,
    add: (jugada) => setJugadas((js) => [{ ...jugada, id: crypto.randomUUID() }, ...js]),
    remove: (id) => setJugadas((js) => js.filter((j) => j.id !== id)),
  };
}
