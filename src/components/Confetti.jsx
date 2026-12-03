import { useEffect, useMemo, useState } from "react";

const COLORS = ["#ffd60a", "#3ce8a0", "#1f6fff", "#ff4fa3", "#ff9f1a", "#ffffff"];
const PIECES = 60;
const DURATION_MS = 3200;

/** Lluvia de confeti (CSS puro). Se desmonta sola al terminar. */
export function Confetti() {
  const [visible, setVisible] = useState(true);
  const pieces = useMemo(
    () =>
      Array.from({ length: PIECES }, (_, i) => ({
        "--x": `${Math.random() * 100}%`,
        "--dx": `${(Math.random() - 0.5) * 240}px`,
        "--r": `${(Math.random() - 0.5) * 1440}deg`,
        "--d": `${1.6 + Math.random() * 1.4}s`,
        "--delay": `${Math.random() * 0.5}s`,
        "--c": COLORS[i % COLORS.length],
      })),
    [],
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setVisible(false);
    const t = setTimeout(() => setVisible(false), DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((style, i) => <i key={i} style={style} />)}
    </div>
  );
}
