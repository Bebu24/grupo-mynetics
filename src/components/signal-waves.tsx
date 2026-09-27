const RADII = [150, 230, 310, 390];

export function SignalWaves({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 800" aria-hidden="true" className={className}>
      {RADII.map((r, i) => (
        <circle
          key={r}
          cx="400"
          cy="400"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="wave"
          style={{ animationDelay: `${i * 1.2}s` }}
        />
      ))}
      <circle cx="400" cy="400" r="70" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
