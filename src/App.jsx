import { useState } from "react";
import { Confetti } from "./components/Confetti.jsx";
import { LotteryBallIcon } from "./components/LotteryBallIcon.jsx";
import { GAMES } from "./config/games.js";
import { SITE } from "./config/site.js";
import { checkJugada } from "./core/checker.js";
import { DrawHero, DrawHeroSkeleton } from "./features/draws/DrawHero.jsx";
import { JugadaCard } from "./features/jugadas/JugadaCard.jsx";
import { JugadaForm } from "./features/jugadas/JugadaForm.jsx";
import { useJugadas } from "./hooks/useJugadas.js";
import { useResults } from "./hooks/useResults.js";

export function App() {
  const [gameId, setGameId] = useState(GAMES[0].id);
  const [formOpen, setFormOpen] = useState(false);
  const results = useResults();
  const { jugadas, add, remove } = useJugadas();

  const game = GAMES.find((g) => g.id === gameId);
  const draws = results.drawsOf(game.id);
  const latest = draws[0];
  const mine = jugadas.filter((j) => j.gameId === game.id);
  const anyWin = latest && mine.some((j) => checkJugada(game, j, latest).won);

  const changeGame = (id) => {
    setGameId(id);
    setFormOpen(false);
  };

  return (
    <div className="app" style={{ "--accent": game.accent }}>
      {anyWin && <Confetti key={game.id} />}

      <header className="header">
        <div className="brand">
          <LotteryBallIcon className="brand-ball" />
          <div>
            <span className="display brand-title">{SITE.name}</span>
            <span className="brand-sub">{SITE.tagline}</span>
          </div>
        </div>
        <nav className="tabs" aria-label="Juegos">
          {GAMES.map((g) => (
            <button key={g.id} type="button" className="btn tab" style={{ "--accent": g.accent }}
              aria-current={g.id === game.id ? "page" : undefined} onClick={() => changeGame(g.id)}>
              {g.name}
            </button>
          ))}
        </nav>
      </header>

      {results.status === "loading" && <DrawHeroSkeleton />}
      {results.status === "error" && (
        <section className="panel hero" role="alert">
          <h1 className="display hero-title">¡Ups!</h1>
          <p>No pude traer los resultados. Revisá la conexión e intentá de nuevo.</p>
          <button type="button" className="btn btn-primary" style={{ justifySelf: "start" }} onClick={results.reload}>Reintentar</button>
        </section>
      )}
      {results.status === "ready" && (latest
        ? <DrawHero key={`${game.id}-${latest.sorteo}`} game={game} draw={latest} />
        : <section className="panel hero"><p>Todavía no hay sorteos de {game.name} cargados.</p></section>)}

      <section aria-labelledby="mis-jugadas">
        <div className="section-head">
          <h2 id="mis-jugadas" className="display section-title">Mis jugadas</h2>
          {!formOpen && (
            <button type="button" className="btn btn-primary" onClick={() => setFormOpen(true)}>+ Cargar jugada</button>
          )}
        </div>

        {formOpen && (
          <JugadaForm key={game.id} game={game} latestDraw={latest}
            onSave={(j) => { add(j); setFormOpen(false); }} onCancel={() => setFormOpen(false)} />
        )}

        {mine.length === 0 && !formOpen ? (
          <div className="panel empty">
            <LotteryBallIcon className="empty-ball" label="?" />
            <p className="display" style={{ fontSize: 30 }}>¡Cargá la primera jugada!</p>
            <p className="muted">Poné los números que jugó tu papá o tu mamá y te digo al toque si ganó.</p>
          </div>
        ) : (
          <ul className="jugadas">
            {mine.map((j) => <JugadaCard key={j.id} game={game} jugada={j} draws={draws} onRemove={remove} />)}
          </ul>
        )}
      </section>

      <footer className="footer muted">
        Resultados de fuentes oficiales, se actualizan solos después de cada sorteo.
        Ante cualquier diferencia, vale el extracto oficial. Jugá con responsabilidad · +18.
      </footer>
    </div>
  );
}
