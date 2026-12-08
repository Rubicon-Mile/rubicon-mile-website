type LogoProps = {
  className?: string;
};

/**
 * Rubicon Mile mark: ink tile, pale river crossed by orange mile path.
 */
export function Logo({ className }: LogoProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="48" height="48" rx="12" fill="currentColor" />
      {/* Rubicon — river band */}
      <path
        d="M6 27 C13 21 19 33 26 27 C33 21 37 31 42 26"
        fill="none"
        stroke="var(--color-paper)"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.38"
      />
      <path
        d="M6 27 C13 21 19 33 26 27 C33 21 37 31 42 26"
        fill="none"
        stroke="var(--color-paper)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Mile path — crossing the river */}
      <path
        d="M10 37 C17 31 23 23 30 17 C34 13.5 37 11.5 41 9.5"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="10" cy="37" r="3" fill="var(--color-accent)" />
      <path
        d="M36.4 7 L42 8.6 L38.2 13 Z"
        fill="var(--color-accent)"
      />
    </svg>
  );
}
