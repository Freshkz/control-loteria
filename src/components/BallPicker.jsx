import { useEffect, useState } from "react";
import { formatNumber, numberRange, parseNumbers } from "../lib/format.js";

/**
 * Elegir números tocando bolillas (celular) o escribiéndolos (PC).
 * @param {number[]} value  números elegidos, ordenados
 * @param {{count:number, min:number, max:number}} rules
 */
export function BallPicker({ value, onChange, rules }) {
  const [text, setText] = useState("");
  const full = value.length >= rules.count;

  // Si la selección cambia desde la grilla, el texto la refleja.
  useEffect(() => {
    if (parseNumbers(text, rules).join() !== value.join()) setText(value.map(formatNumber).join(" "));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const toggle = (n) => {
    if (value.includes(n)) onChange(value.filter((x) => x !== n));
    else if (!full) onChange([...value, n].sort((a, b) => a - b));
  };

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div className="picker-head">
        <span className="label" style={{ margin: 0 }}>Números jugados</span>
        <span className="counter" data-full={full}>{value.length}/{rules.count}</span>
      </div>
      <input
        className="input"
        inputMode="numeric"
        placeholder={`Escribí los ${rules.count} números o tocalos abajo`}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange(parseNumbers(e.target.value, rules));
        }}
        aria-label="Números jugados"
      />
      <div className="picker">
        {numberRange(rules.min, rules.max).map((n) => {
          const selected = value.includes(n);
          return (
            <button
              key={n}
              type="button"
              className="ball ball-btn"
              aria-pressed={selected}
              disabled={!selected && full}
              onClick={() => toggle(n)}
            >
              {formatNumber(n)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
