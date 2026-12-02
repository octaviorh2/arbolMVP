const adopted = [
  [300, 150],
  [180, 120],
  [340, 240],
  [260, 340],
  [150, 300],
  [320, 330],
  [170, 205],
  [230, 80],
] as const;

const available = [
  [372, 200],
  [142, 160],
  [212, 372],
] as const;

export function GrowthMapIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 480"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="240" cy="240" r="210" stroke="var(--brand)" strokeOpacity="0.22" strokeWidth="1.5" fill="none" />
      <circle cx="240" cy="240" r="160" stroke="var(--brand)" strokeOpacity="0.32" strokeWidth="1.5" fill="none" />
      <circle cx="240" cy="240" r="110" stroke="var(--brand)" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
      <circle cx="240" cy="240" r="60" stroke="var(--brand)" strokeOpacity="0.65" strokeWidth="1.5" fill="none" />
      <circle cx="240" cy="240" r="9" fill="var(--brand)" />

      {adopted.map(([x, y]) => (
        <circle key={`a-${x}-${y}`} cx={x} cy={y} r="6" fill="var(--brass)" />
      ))}
      {available.map(([x, y]) => (
        <circle
          key={`d-${x}-${y}`}
          cx={x}
          cy={y}
          r="6"
          fill="var(--surface)"
          stroke="var(--brand)"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}
