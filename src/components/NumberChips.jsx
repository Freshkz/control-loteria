import { cx } from "@fresh/ui";
import { formatNumber } from "../core/numbers.js";

/** Números de un cartón; los acertados se iluminan en neón. */
export function NumberChips({ numbers, hits = [] }) {
  const hitSet = new Set(hits);
  return (
    <ul className="flex flex-wrap gap-1.5">
      {numbers.map((n) => {
        const hit = hitSet.has(n);
        return (
          <li
            key={n}
            className={cx(
              "grid h-8 min-w-8 place-items-center rounded-full border px-1.5 font-fresh-mono text-sm",
              hit
                ? "border-fresh-neon bg-fresh-neon/20 font-medium text-fresh-neon"
                : "border-fresh-border text-fresh-text-muted",
            )}
          >
            <span className="sr-only">{hit ? "acertado " : ""}</span>
            {formatNumber(n)}
          </li>
        );
      })}
    </ul>
  );
}
