import { BallRow } from "../../components/Ball.jsx";
import { formatLongDate, formatShortDate } from "../../lib/format.js";

/** Panel grande con el último sorteo oficial del juego. */
export function DrawHero({ game, draw }) {
  return (
    <section className="panel hero" aria-labelledby="hero-title">
      <div className="hero-head">
        <div>
          <span className="eyebrow">Último sorteo oficial</span>
          <h1 id="hero-title" className="display hero-title">{game.name} <span style={{ whiteSpace: "nowrap" }}>· Sorteo {draw.sorteo}</span></h1>
          <p className="muted ui" style={{ fontSize: 18 }}>{formatLongDate(draw.date)}</p>
        </div>
        {draw.next && (
          <span className="chip">Próximo: Nº {draw.next.sorteo} · {formatShortDate(draw.next.date)}</span>
        )}
      </div>

      {game.parts.filter((p) => draw.parts[p.id]).map((part) => (
        <div key={`${draw.sorteo}-${part.id}`} className="hero-part">
          {game.parts.length > 1 && <h2 className="ui" style={{ fontSize: 20, textTransform: "uppercase" }}>{part.name}</h2>}
          <BallRow numbers={draw.parts[part.id].numbers} label={`Números del ${part.name}`} />
        </div>
      ))}

      <div className="hero-meta muted">
        <span>Fuente: <a href={draw.source.url} target="_blank" rel="noreferrer">{draw.source.name}</a></span>
        {draw.source.pdf && <a href={draw.source.pdf} target="_blank" rel="noreferrer">Extracto oficial (PDF)</a>}
        {draw.expires && <span>Se cobra hasta el {formatShortDate(draw.expires)}</span>}
      </div>
    </section>
  );
}

/** Mientras cargan los resultados. */
export function DrawHeroSkeleton() {
  return (
    <section className="panel hero" aria-busy="true" aria-label="Cargando resultados">
      <span className="eyebrow">Buscando el último sorteo…</span>
      <div className="balls">{Array.from({ length: 5 }, (_, i) => <span key={i} className="skeleton" />)}</div>
    </section>
  );
}
