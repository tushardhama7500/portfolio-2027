// The wavy shapes used for badges, the hero rings and the card artwork.
export function wavy(radius, depth, lobes, cx = 50, cy = 50) {
  const steps = lobes * 12;
  const points = Array.from({ length: steps }, (_, i) => {
    const a = (i / steps) * Math.PI * 2;
    const r = radius + depth * Math.sin(a * lobes);
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  });
  return `M${points.join('L')}Z`;
}

export function Badge({ children, color = 'var(--c4)', ink = 'var(--ink-on-bright)', className = '' }) {
  return (
    <span className={`badge ${className}`} style={{ color: ink }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={wavy(42, 6, 9)} fill={color} stroke="var(--outline)" strokeWidth="5" strokeLinejoin="round" />
      </svg>
      <span>{children}</span>
    </span>
  );
}

const RINGS = [
  [47, 1.6, 12, 'var(--c1)'],
  [41.5, 1.5, 14, 'var(--c2)'],
  [36, 1.4, 12, 'var(--c3)'],
  [30.5, 1.4, 14, 'var(--c4)'],
  [25, 1.3, 11, 'var(--c5)'],
  [19.5, 1.2, 12, 'var(--c1)'],
  [14, 1.4, 9, 'var(--c2)'],
  [9, 0.9, 11, 'var(--c3)'],
];

export function Rings({ progress }) {
  return (
    <svg className="rings" viewBox="0 0 100 100" aria-hidden="true" style={{ '--p': progress / 100 }}>
      {RINGS.map(([r, depth, lobes, fill], i) => (
        <path key={r} d={wavy(r, depth, lobes)} fill={fill} stroke="var(--ink-on-bright)" strokeWidth="1.1"
          style={{ animationDuration: `${50 - i * 4}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }} />
      ))}
    </svg>
  );
}

// Generated artwork, different for every project.
export function Art({ seed }) {
  const color = (n) => `var(--c${((seed + n) % 5) + 1})`;
  return (
    <svg className="art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="160" height="90" fill={color(0)} />
      {[52, 40, 28, 16].map((r, i) => (
        <path key={r} d={wavy(r, 2.4, 7 + ((seed + i) % 5), 30 + ((seed * 37) % 100), 45 + ((seed % 3) - 1) * 14)}
          fill={color(i + 1)} stroke="var(--ink-on-bright)" strokeWidth="1.4" />
      ))}
    </svg>
  );
}
