import { useState } from "react";
import { Button, Card } from "@fresh/ui";
import { NumberPicker } from "../../components/NumberPicker.jsx";
import { validateNumbers } from "../../core/checker.js";

/** Alta de un cartón. Se carga una sola vez y queda guardado para todos los sorteos. */
export function TicketForm({ game, onAdd, ticketCount }) {
  const [label, setLabel] = useState("");
  const [numbers, setNumbers] = useState([]);
  const [error, setError] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const problem = validateNumbers(numbers, game.pick);
    if (problem) return setError(problem);
    onAdd(game.id, label.trim() || `Cartón ${ticketCount + 1}`, numbers);
    setNumbers([]);
    setLabel("");
    setError(null);
  };

  return (
    <Card eyebrow="Se carga una sola vez" title={`Cargar cartón de ${game.name}`}>
      <form onSubmit={submit} className="space-y-4">
        <input
          className="fresh-input w-full"
          placeholder="Nombre (ej. Papá, Mamá)"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          maxLength={40}
          aria-label="Nombre del cartón"
        />
        <NumberPicker value={numbers} onChange={setNumbers} rules={game.pick} label="Números jugados" />
        {error && <p className="text-sm text-fresh-crimson" role="alert">{error}</p>}
        <Button type="submit" className="w-full">Guardar cartón</Button>
      </form>
    </Card>
  );
}
