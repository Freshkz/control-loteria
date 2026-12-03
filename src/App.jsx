import { useState } from "react";
import { cx, FreshLogo, MascotStatus } from "@fresh/ui";
import { GAMES } from "./config/games.js";
import { CheckList } from "./features/check/CheckList.jsx";
import { summarize } from "./features/check/summary.js";
import { ResultsForm } from "./features/results/ResultsForm.jsx";
import { TicketForm } from "./features/tickets/TicketForm.jsx";
import { useLotteryData } from "./hooks/useLotteryData.js";

export function App() {
  const [gameId, setGameId] = useState(GAMES[0].id);
  const data = useLotteryData();
  const game = GAMES.find((g) => g.id === gameId);
  const tickets = data.tickets.filter((t) => t.gameId === game.id);
  const results = data.results[game.id] ?? {};
  const status = summarize(game, tickets, results);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <FreshLogo product="Control Lotería" />
        <nav className="flex gap-2" aria-label="Juegos">
          {GAMES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGameId(g.id)}
              aria-current={g.id === game.id ? "page" : undefined}
              className={cx("fresh-btn fresh-btn-sm", g.id === game.id ? "fresh-btn-secondary" : "fresh-btn-ghost")}
            >
              {g.name}
            </button>
          ))}
        </nav>
      </header>

      <MascotStatus state={status.state} title={status.title} message={status.message} size={90} />

      {/* Celular: resultados → cartones → alta. PC: formularios a la izquierda, cartones a la derecha. */}
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="lg:col-start-1">
          <ResultsForm game={game} results={results} onChange={data.setDrawResult} onClear={data.clearResults} />
        </div>
        <section className="space-y-3 lg:col-start-2 lg:row-span-2 lg:row-start-1" aria-label="Control de cartones">
          <h2 className="fresh-eyebrow">Mis cartones</h2>
          <CheckList game={game} tickets={tickets} results={results} onRemove={data.removeTicket} />
        </section>
        <div className="lg:col-start-1">
          <TicketForm key={game.id} game={game} onAdd={data.addTicket} ticketCount={tickets.length} />
        </div>
      </div>
    </div>
  );
}
