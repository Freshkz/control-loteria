import { formatNumber } from "../lib/format.js";

/**
 * Bolilla de lotería.
 * @param {"drawn"|"hit"|"miss"} variant  drawn = salió en el sorteo, hit = acertada, miss = no salió
 * @param {number} index  orden para la animación de caída (escalonada)
 */
export function Ball({ number, variant = "drawn", index = 0, small = false, animate = true }) {
  const classes = ["ball", `ball-${variant}`, small && "ball-sm", animate && "ball-drop"].filter(Boolean).join(" ");
  return (
    <li className={classes} style={{ "--i": index }} aria-label={`${number}${variant === "hit" ? ", acertado" : ""}`}>
      {formatNumber(number)}
    </li>
  );
}

/** Fila de bolillas. Si se pasa `hits`, marca acertadas y no acertadas. */
export function BallRow({ numbers, hits, small, animate = true, label }) {
  const hitSet = hits ? new Set(hits) : null;
  return (
    <ol className="balls" aria-label={label}>
      {numbers.map((n, i) => (
        <Ball
          key={n}
          number={n}
          index={i}
          small={small}
          animate={animate}
          variant={hitSet ? (hitSet.has(n) ? "hit" : "miss") : "drawn"}
        />
      ))}
    </ol>
  );
}
