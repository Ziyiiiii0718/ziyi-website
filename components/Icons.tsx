type P = { size?: number; className?: string; style?: React.CSSProperties };

export function Paw({ size = 24, className, style }: P) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} fill="currentColor" aria-hidden="true" className={className} style={style}>
      <ellipse cx="6.5" cy="13.5" rx="3.1" ry="4.1" transform="rotate(-22 6.5 13.5)" />
      <ellipse cx="12.3" cy="7.2" rx="3.2" ry="4.4" transform="rotate(-7 12.3 7.2)" />
      <ellipse cx="19.7" cy="7.2" rx="3.2" ry="4.4" transform="rotate(7 19.7 7.2)" />
      <ellipse cx="25.5" cy="13.5" rx="3.1" ry="4.1" transform="rotate(22 25.5 13.5)" />
      <path d="M16 14.2c-4.6 0-9.2 5.3-9.2 9.4 0 2.8 2.2 4.1 4.7 4.1 1.9 0 3.1-.9 4.5-.9s2.6.9 4.5.9c2.5 0 4.7-1.3 4.7-4.1 0-4.1-4.6-9.4-9.2-9.4z" />
    </svg>
  );
}

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Croissant({ size = 24, className }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className} {...line}>
      <path d="M4.5 15.5c-1.5-3 0-7.5 4-9.5 2-.9 4.5-.9 6.5 0 4 2 5.5 6.5 4 9.5" />
      <path d="M4.5 15.5c1.5 1.8 4.5 2.5 7.5 2.5s6-.7 7.5-2.5" />
      <path d="M9.5 6.3 11 17.8M14.5 6.3 13 17.8M6.3 9.5l3.6 8M17.7 9.5l-3.6 8" />
    </svg>
  );
}

export function Plane({ size = 24, className }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className} {...line}>
      <path d="M3 13.5 21 5l-4.5 15-4.3-5.6L3 13.5z" />
      <path d="M12.2 14.4 21 5" />
    </svg>
  );
}

export function Heart({ size = 24, className }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className} {...line}>
      <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
    </svg>
  );
}

export function CodeIcon({ size = 24, className }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className} {...line}>
      <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 5l-3 14" />
    </svg>
  );
}

export function Arrow({ size = 20, className }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className} {...line}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function CatFace({ size = 48, className }: P) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className={className} {...line} strokeWidth={2.4}>
      <path d="M10 21 9 7.5l10 6.5h10l10-6.5L38 21" />
      <path d="M10 21c-1 10 5 18 14 18s15-8 14-18" />
      <circle cx="18" cy="25" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="30" cy="25" r="1.7" fill="currentColor" stroke="none" />
      <path d="m22 30 2 1.5 2-1.5" />
      <path d="M4 27h8M5 32l7-2M44 27h-8M43 32l-7-2" />
    </svg>
  );
}
