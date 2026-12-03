import { Badge, Button, Card, FreshMascot } from "@fresh/ui";
import { NumberChips } from "../../components/NumberChips.jsx";
import { checkTicket, PRIZE } from "../../core/checker.js";

const PRIZE_VIEW = {
  [PRIZE.WIN]: { tone: "neon", text: (c) => `¡Premio! ${c.count} aciertos` },
  [PRIZE.MAYBE]: { tone: "gold", text: (c) => `Posible premio: ${c.count} aciertos` },
  [PRIZE.NONE]: { tone: "muted", text: (c) => `${c.count} aciertos` },
  [PRIZE.PENDING]: { tone: "violet", text: () => "Faltan cargar números" },
};

/** Lista de cartones guardados con el control contra cada sorteo. */
export function CheckList({ game, tickets, results, onRemove }) {
  if (tickets.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-2 text-center">
        <FreshMascot state="idle" size={110} decorative />
        <p className="font-semibold">Todavía no hay cartones de {game.name}</p>
        <p className="text-sm text-fresh-text-secondary">Cargalos una vez y quedan guardados.</p>
      </Card>
    );
  }

  return (
    <ul className="space-y-3">
      {tickets.map((ticket) => {
        const checks = checkTicket(game, ticket.numbers, results);
        return (
          <li key={ticket.id}>
            <Card
              title={ticket.label}
              actions={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => confirm(`¿Borrar "${ticket.label}"?`) && onRemove(ticket.id)}
                >
                  Borrar
                </Button>
              }
            >
              <div className="space-y-4">
                {checks.map((check) => {
                  const draw = game.draws.find((d) => d.id === check.drawId);
                  const view = PRIZE_VIEW[check.prize];
                  return (
                    <div key={check.drawId} className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {game.draws.length > 1 && <span className="fresh-eyebrow">{draw.name}</span>}
                        <Badge tone={view.tone} dot={check.prize === PRIZE.WIN}>{view.text(check)}</Badge>
                      </div>
                      <NumberChips numbers={ticket.numbers} hits={check.hits} />
                      {check.prize === PRIZE.MAYBE && draw.maybeNote && (
                        <p className="text-xs text-fresh-text-secondary">{draw.maybeNote}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
