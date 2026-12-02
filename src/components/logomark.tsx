export function Logomark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="12" cy="12" r="2.6" fill="currentColor" />
      <line
        x1="12"
        y1="2.75"
        x2="12"
        y2="1.1"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
