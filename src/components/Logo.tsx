export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        className="h-8 w-8 shrink-0"
        role="img"
        aria-label="Ankit Jha monogram"
      >
        <defs>
          <linearGradient id="aj-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--glow-primary)" />
            <stop offset="100%" stopColor="var(--glow-accent)" />
          </linearGradient>
        </defs>
        <path
          d="M4 42 L18 6 L26 26"
          fill="none"
          stroke="url(#aj-grad)"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <path d="M10 31 H22" stroke="url(#aj-grad)" strokeWidth="2.4" />
        <path
          d="M42 8 V30 A9 9 0 0 1 27 37"
          fill="none"
          stroke="url(#aj-grad)"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <path d="M32 8 H44" stroke="url(#aj-grad)" strokeWidth="2.4" />
        <circle cx="27" cy="37" r="3.2" fill="none" stroke="url(#aj-grad)" strokeWidth="2" />
        <circle cx="27" cy="37" r="1" fill="url(#aj-grad)" />
      </svg>
      <span className="font-display text-sm font-bold tracking-[0.35em] text-foreground">
        AJ
      </span>
    </span>
  );
}