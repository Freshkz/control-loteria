import { useState } from "react";
import { BallPicker } from "../../components/BallPicker.jsx";
import { OWNER_SUGGESTIONS } from "../../config/site.js";
import { checkJugada, validateNumbers } from "../../core/checker.js";
import { JugadaResult } from "./JugadaResult.jsx";

/** Cargar una jugada. Mientras se eligen los números, ya muestra cómo le fue en el último sorteo. */
export function JugadaForm({ game, latestDraw, onSave, onCancel }) {
  const [owner, setOwner] = useState(OWNER_SUGGESTIONS[0]);
  const [numbers, setNumbers] = useState([]);
  const [carton, setCarton] = useState("");
  const [error, setError] = useState(null);

  const complete = numbers.length === game.pick.count;
  const preview = complete && latestDraw ? checkJugada(game, { numbers, carton }, latestDraw) : null;

  const submit = (e) => {
    e.preventDefault();
    const problem = validateNumbers(numbers, game.pick) ?? (owner.trim() ? null : "Poné de quién es la jugada.");
    if (problem) return setError(problem);
    onSave({ gameId: game.id, owner: owner.trim(), numbers, ...(carton.trim() && { carton: carton.trim() }) });
  };

  return (
    <form className="panel form" onSubmit={submit} aria-labelledby="form-title">
      <h2 id="form-title" className="display" style={{ fontSize: 34 }}>Nueva jugada de {game.name}</h2>

      <div>
        <span className="label">¿De quién es?</span>
        <div className="owners">
          {OWNER_SUGGESTIONS.map((name) => (
            <button key={name} type="button" className="btn btn-sm owner-chip" aria-pressed={owner === name} onClick={() => setOwner(name)}>
              {name}
            </button>
          ))}
        </div>
        <input className="input" style={{ marginTop: 10 }} value={owner} maxLength={30} onChange={(e) => setOwner(e.target.value)} aria-label="Nombre" />
      </div>

      <BallPicker value={numbers} onChange={setNumbers} rules={game.pick} />

      {game.carton && (
        <div>
          <label className="label" htmlFor="carton">Nº de cartón (opcional, también da premios)</label>
          <input id="carton" className="input" inputMode="numeric" placeholder="Ej. 362017" value={carton}
            onChange={(e) => setCarton(e.target.value.replace(/\D/g, ""))} maxLength={9} />
        </div>
      )}

      {preview && (
        <div className="preview">
          <span className="eyebrow" style={{ justifySelf: "start" }}>Control rápido · sorteo {latestDraw.sorteo}</span>
          <JugadaResult numbers={numbers} result={preview} draw={latestDraw} small={game.pick.count > 5} />
        </div>
      )}

      {error && <p className="error" role="alert">{error}</p>}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={!complete}>Guardar jugada</button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}
