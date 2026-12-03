import { Button, Card } from "@fresh/ui";
import { NumberPicker } from "../../components/NumberPicker.jsx";

/** Números que salieron en cada sorteo del juego. Se guardan solos al tocarlos. */
export function ResultsForm({ game, results, onChange, onClear }) {
  const range = { min: game.pick.min, max: game.pick.max };
  return (
    <Card
      eyebrow="En cada sorteo"
      title="Números que salieron"
      actions={<Button variant="ghost" size="sm" onClick={() => onClear(game.id)}>Nuevo sorteo</Button>}
    >
      <div className="space-y-6">
        {game.draws.map((draw) => (
          <NumberPicker
            key={draw.id}
            label={draw.name}
            value={results[draw.id] ?? []}
            onChange={(numbers) => onChange(game.id, draw.id, numbers)}
            rules={{ ...range, count: draw.drawSize }}
          />
        ))}
      </div>
    </Card>
  );
}
