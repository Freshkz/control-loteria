import { useEffect, useState } from "react";
import { cx } from "@fresh/ui";
import { formatNumber, numberRange, parseNumbers } from "../core/numbers.js";

/**
 * Elegir números de dos formas: tocando la grilla (celular) o escribiéndolos (PC).
 * @param {number[]} value  números elegidos (ordenados)
 * @param {{count:number, min:number, max:number}} rules
 */
export function NumberPicker({ value, onChange, rules, label }) {
  const [text, setText] = useState(() => value.map(formatNumber).join(" "));
  const full = value.length >= rules.count;

  // Si la selección cambia desde afuera (grilla, limpiar), el texto la refleja.
  useEffect(() => {
    const parsed = parseNumbers(text, rules);
    if (parsed.join() !== value.join()) setText(value.map(formatNumber).join(" "));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleText = (e) => {
    setText(e.target.value);
    onChange(parseNumbers(e.target.value, rules));
  };

  const toggle = (n) => {
    if (value.includes(n)) onChange(value.filter((x) => x !== n));
    else if (!full) onChange([...value, n].sort((a, b) => a - b));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        {label && <span className="fresh-eyebrow">{label}</span>}
        <span className={cx("font-fresh-mono text-sm", full ? "text-fresh-neon" : "text-fresh-text-muted")}>
          {value.length}/{rules.count}
        </span>
      </div>
      <input
        className="fresh-input w-full font-fresh-mono"
        inputMode="numeric"
        placeholder={`Escribí ${rules.count} números o tocalos abajo`}
        value={text}
        onChange={handleText}
        aria-label={label ?? "Números"}
      />
      <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8">
        {numberRange(rules.min, rules.max).map((n) => {
          const selected = value.includes(n);
          return (
            <button
              key={n}
              type="button"
              onClick={() => toggle(n)}
              disabled={!selected && full}
              aria-pressed={selected}
              className={cx(
                "h-10 rounded-fresh-sm border font-fresh-mono text-sm transition-colors",
                selected
                  ? "border-fresh-violet bg-fresh-violet/25 text-fresh-text"
                  : "border-fresh-border bg-fresh-surface text-fresh-text-secondary hover:bg-fresh-surface-hover",
                !selected && full && "opacity-35",
              )}
            >
              {formatNumber(n)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
