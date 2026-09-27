const PATHS = [
  { d: "M120 220 H300", delay: 0 },
  { d: "M300 220 C350 220 370 130 430 130", delay: 0.7 },
  { d: "M300 220 C350 220 370 310 430 310", delay: 0.7 },
  { d: "M430 130 C475 130 495 70 560 70", delay: 1.4 },
  { d: "M430 130 H560", delay: 1.4 },
  { d: "M430 130 C475 130 495 190 560 190", delay: 1.4 },
  { d: "M430 310 C475 310 495 250 560 250", delay: 1.4 },
  { d: "M430 310 H560", delay: 1.4 },
  { d: "M430 310 C475 310 495 370 560 370", delay: 1.4 },
];

const SPLITTERS = [
  [300, 220],
  [430, 130],
  [430, 310],
];

const ENDS = [70, 130, 190, 250, 310, 370].map((y) => [560, y]);

export function FiberNetwork({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 620 440"
      className={className}
      role="img"
      aria-label="Esquema de red de fibra óptica: red principal, redes secundarias y ramales"
    >
      <rect x="20" y="182" width="100" height="76" rx="16" className="fiber-box" />
      <text x="70" y="226" textAnchor="middle" className="fiber-box-label">
        OTDR
      </text>
      {PATHS.map((path, i) => (
        <path key={`line-${i}`} d={path.d} className="fiber-line" />
      ))}
      {PATHS.map((path, i) => (
        <path key={`pulse-${i}`} d={path.d} pathLength={100} className="fiber-pulse" style={{ animationDelay: `${path.delay}s` }} />
      ))}
      {SPLITTERS.map(([x, y]) => (
        <circle key={`splitter-${x}-${y}`} cx={x} cy={y} r="7" className="fiber-splitter" />
      ))}
      {ENDS.map(([x, y]) => (
        <circle key={`end-${y}`} cx={x} cy={y} r="9" className="fiber-end" />
      ))}
      <text x="210" y="204" textAnchor="middle" className="fiber-label">
        Red principal
      </text>
      <text x="384" y="350" textAnchor="end" className="fiber-label">
        Red secundaria
      </text>
      <text x="560" y="42" textAnchor="middle" className="fiber-label">
        Ramales
      </text>
    </svg>
  );
}
