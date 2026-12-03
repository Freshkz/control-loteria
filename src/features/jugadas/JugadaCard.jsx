import { useState } from "react";
import { checkJugada } from "../../core/checker.js";
import { formatShortDate } from "../../lib/format.js";
import { JugadaResult } from "./JugadaResult.jsx";

/** Una jugada guardada, controlada contra el sorteo elegido (por defecto, el último). */
export function JugadaCard({ game, jugada, draws, onRemove }) {
  const [sorteo, setSorteo] = useState(draws[0]?.sorteo);
  const draw = draws.find((d) => d.sorteo === sorteo) ?? draws[0];
  const result = draw ? checkJugada(game, jugada, draw) : null;

  const remove = () => {
    if (confirm(`¿Borrar la jugada de ${jugada.owner}?`)) onRemove(jugada.id);
  };

  return (
    <li className={`panel card${result?.won ? " card-won" : ""}`}>
      <div className="card-head">
        <div>
          <h3 className="display card-owner">{jugada.owner}</h3>
          {jugada.carton && <p className="muted ui">Cartón Nº {jugada.carton}</p>}
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={remove} aria-label={`Borrar jugada de ${jugada.owner}`}>
          Borrar
        </button>
      </div>

      {result ? (
        <JugadaResult key={draw.sorteo} numbers={jugada.numbers} result={result} draw={draw} small={game.pick.count > 5} />
      ) : (
        <p className="muted">Todavía no hay resultados de {game.name}.</p>
      )}

      {draws.length > 1 && (
        <div className="card-foot">
          <label className="muted ui" htmlFor={`sorteo-${jugada.id}`}>Controlar contra</label>
          <select id={`sorteo-${jugada.id}`} className="select" value={draw.sorteo} onChange={(e) => setSorteo(Number(e.target.value))}>
            {draws.map((d, i) => (
              <option key={d.sorteo} value={d.sorteo}>
                Nº {d.sorteo} · {formatShortDate(d.date)}{i === 0 ? " (último)" : ""}
              </option>
            ))}
          </select>
        </div>
      )}
    </li>
  );
}
