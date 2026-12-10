// Organic section transitions. `fill` is a CSS color var; each shape is unique.
type P = { fill: string; className?: string; flip?: boolean };
const base = "block w-full h-auto pointer-events-none";

export function DripDivider({ fill, className = "", flip }: P) {
  return (
    <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className={`${base} ${flip ? "rotate-180" : ""} ${className}`}>
      <path fill={fill} d="M0 0h1440v38c-40 0-52 18-60 44-6 22-30 22-34 0-6-30-24-44-70-44-60 0-70 6-120 6s-56 54-82 54-24-50-60-54c-50-6-120 0-170 0-40 0-44 26-52 48-6 18-28 18-32-2-6-28-26-46-80-46-70 0-120 2-170 2-40 0-48 60-78 60s-30-58-66-62C230 40 160 40 120 40 60 40 30 38 0 38z" />
    </svg>
  );
}

export function HeroIcingDivider({ fill, className = "" }: Omit<P, "flip">) {
  return (
    <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className={`${base} ${className}`}>
      <path
        fill={fill}
        d="M0 120V68c32 0 54-16 68-36 10-14 30-14 38 2 10 22 28 32 58 32 36 0 54-12 72-24 16-10 34-6 44 10 12 20 34 26 62 24 34-2 56-22 72-48 10-16 32-16 40 2 12 26 32 38 68 38 42 0 64-10 88-20 20-8 40-2 52 14 14 18 38 22 66 18 32-4 52-24 68-46 10-14 30-14 38 2 14 26 36 36 74 36 44 0 70-12 96-24 18-8 38-2 48 14 12 20 36 24 64 20 34-4 54-24 68-48 10-16 30-16 40 2 14 24 36 34 74 34 40 0 68-10 100-10V120H0z"
      />
      <path
        fill="none"
        stroke="white"
        strokeOpacity="0.18"
        strokeWidth="3"
        strokeLinecap="round"
        d="M12 72c28 0 46-13 60-32m182 14c14 16 32 22 56 20m214-4c36 0 58-9 80-18m264 20c38 0 62-10 86-22m254 20c34 0 58-9 86-10"
      />
    </svg>
  );
}

export function WaveDivider({ fill, className = "", flip }: P) {
  return (
    <svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className={`${base} ${flip ? "rotate-180" : ""} ${className}`}>
      <path fill={fill} d="M0 90V40c120-40 240-40 360 0s240 40 360 0 240-40 360 0 240 40 360 0v50z" />
    </svg>
  );
}

export function ScallopDivider({ fill, className = "" }: P) {
  const n = 24, w = 1440 / n;
  let d = `M0 60`;
  for (let i = 0; i < n; i++) d += ` a${w / 2} ${w / 2.4} 0 0 1 ${w} 0`;
  d += " V80 H0z";
  return (
    <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={`${base} ${className}`}>
      <path fill={fill} d={d} />
    </svg>
  );
}

export function CreamDivider({ fill, className = "" }: P) {
  return (
    <svg aria-hidden viewBox="0 0 1440 110" preserveAspectRatio="none" className={`${base} ${className}`}>
      <path fill={fill} d="M0 110V70c60-50 140-60 200-20 40-50 130-60 190-10 50-60 150-50 200 0 60-50 160-40 210 10 50-50 150-55 210-5 50-50 150-45 200 5 60-45 160-40 230 10v50z" />
    </svg>
  );
}

export function Sparkle({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} style={style}>
      <path fill="currentColor" d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" />
    </svg>
  );
}

export function Sprinkles({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const s = [
    [10, 20, 30, "var(--sweet-lemon)"], [80, 60, -20, "var(--candy-pink)"], [150, 15, 60, "var(--bubble-blue)"],
    [40, 110, 10, "var(--sumel-red)"], [120, 120, -50, "var(--sweet-lemon)"], [190, 80, 25, "var(--candy-pink)"],
  ] as const;
  return (
    <svg aria-hidden viewBox="0 0 220 150" className={className} style={style}>
      {s.map(([x, y, r, c], i) => (
        <rect key={i} x={x} y={y} width="22" height="7" rx="3.5" fill={c} transform={`rotate(${r} ${x + 11} ${y + 3})`} />
      ))}
    </svg>
  );
}
