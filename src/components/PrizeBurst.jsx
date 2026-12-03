// Estallido estilo cómic ("¡POW!") para anunciar un premio.

const POINTS = 16;
const star = Array.from({ length: POINTS * 2 }, (_, i) => {
  const angle = (Math.PI * i) / POINTS;
  const r = i % 2 === 0 ? 50 : 36;
  return `${50 + r * Math.cos(angle)},${50 + r * 0.62 * Math.sin(angle)}`;
}).join(" ");

export function PrizeBurst({ title, amount }) {
  return (
    <div className="burst" role="status">
      <svg viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden>
        <polygon points={star} transform="translate(0 -19)" fill="#ffd60a" stroke="#070b1a" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <div className="burst-text">
        <p className="burst-title">{title}</p>
        {amount && <p className="burst-amount">{amount}</p>}
      </div>
    </div>
  );
}
