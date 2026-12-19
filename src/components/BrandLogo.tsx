interface BrandLogoProps {
  compact?: boolean;
  showSubline?: boolean;
}

/**
 * Minimal monoline architectural roofline and "D" monogram mark for Dev Hotel & Restaurant.
 */
export function BrandLogo({ compact = false, showSubline = false }: BrandLogoProps) {
  const iconSize = compact ? 30 : 36;

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0 block"
      >
        <path
          d="M4 15L18 5L32 15"
          stroke="var(--color-accent)"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 16V30M11 16H17.5C22.2 16 25.5 19.1 25.5 23C25.5 26.9 22.2 30 17.5 30H11"
          stroke="var(--color-ink)"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 30H31"
          stroke="var(--color-accent)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-normal tracking-tight text-ink ${
            compact ? 'text-base sm:text-xl' : 'text-xl sm:text-2xl'
          }`}
        >
          Dev Hotel &amp; Restaurant
        </span>
        {showSubline && (
          <span className="mt-1.5 text-xs text-muted">
            Opp. Patanjali Yog Peeth, Haridwar
          </span>
        )}
      </span>
    </span>
  );
}
