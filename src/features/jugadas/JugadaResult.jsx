import { BallRow } from "../../components/Ball.jsx";
import { PrizeBurst } from "../../components/PrizeBurst.jsx";
import { PRIZE } from "../../core/checker.js";
import { formatMoney, formatShortDate } from "../../lib/format.js";

/** Resultado de controlar una jugada: bolillas acertadas, premio por sorteo y total. */
export function JugadaResult({ numbers, result, draw, showBurst = true, small = false }) {
  const amountText = result.total > 0 ? formatMoney(result.total) : "Monto a confirmar";

  return (
    <div style={{ display: "grid", gap: 14 }}>
      {showBurst && result.won && (
        <PrizeBurst title="¡GANÓ!" amount={result.unconfirmed && result.total === 0 ? "Confirmá en la agencia" : amountText} />
      )}

      {result.parts.map((part) => (
        <div key={part.partId} className="card-part">
          <div className="card-part-head">
            {result.parts.length > 1 && <span className="ui" style={{ textTransform: "uppercase" }}>{part.name}</span>}
            <span className="result-pill" data-win={part.prize === PRIZE.WIN}>
              {part.prize === PRIZE.WIN
                ? `¡${part.count} aciertos! ${part.amount ? formatMoney(part.amount) : "(monto a confirmar)"}`
                : `${part.count} aciertos · sin premio`}
            </span>
          </div>
          <BallRow numbers={numbers} hits={part.hits} small={small} label={`Jugada contra ${part.name}`} />
        </div>
      ))}

      {result.carton !== null && (
        <p className="result-pill" data-win="true" style={{ justifySelf: "start" }}>
          ¡Número de cartón premiado! {formatMoney(result.carton)}
        </p>
      )}
      {result.won && draw.expires && (
        <p className="ui">Cobrar en la agencia antes del {formatShortDate(draw.expires)}.</p>
      )}
    </div>
  );
}
