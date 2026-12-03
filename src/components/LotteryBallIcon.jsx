/** Bolilla ilustrada (logo y estados vacíos). */
export function LotteryBallIcon({ className, label = "7" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden>
      <circle cx="33" cy="33" r="28" fill="#070b1a" />
      <circle cx="30" cy="30" r="27" fill="#ffd60a" stroke="#070b1a" strokeWidth="3" />
      <circle cx="30" cy="30" r="14" fill="#fff" stroke="#070b1a" strokeWidth="2.5" />
      <ellipse cx="20" cy="17" rx="6" ry="3.5" fill="#fff" opacity="0.8" transform="rotate(-30 20 17)" />
      <text x="30" y="37" textAnchor="middle" fontFamily="Bangers, Impact, sans-serif" fontSize="20" fill="#070b1a">{label}</text>
    </svg>
  );
}
