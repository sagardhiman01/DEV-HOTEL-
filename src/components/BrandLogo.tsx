interface BrandLogoProps {
  compact?: boolean;
  showSubline?: boolean;
}

/**
 * Bespoke architectural arch & "D" monogram crest for Dev Hotel & Restaurant.
 * Uses CSS variables from tokens.css so emblem strokes adapt seamlessly to the dark Kiln palette.
 */
export function BrandLogo({ compact = false, showSubline = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-xl border border-rule bg-paper-2 shadow-sm ${
          compact ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-10 w-10'
        }`}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="block"
        >
          <path
            d="M8.5 32V17.5C8.5 11.425 13.649 6.5 20 6.5C26.351 6.5 31.5 11.425 31.5 17.5V32"
            stroke="var(--color-accent)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M14.2 31.5V16.8H19.8C23.7 16.8 26.2 19.8 26.2 24.15C26.2 28.5 23.7 31.5 19.8 31.5H14.2Z"
            stroke="var(--color-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="11.2" r="1.5" fill="var(--color-accent)" />
          <path
            d="M6.5 32H33.5"
            stroke="var(--color-accent)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-medium tracking-tight text-ink ${
            compact ? 'text-base sm:text-xl' : 'text-xl sm:text-2xl'
          }`}
        >
          Dev Hotel &amp; Restaurant
        </span>
        {showSubline && (
          <span className="mt-1 text-xs text-muted">
            Opp. Patanjali Yog Peeth, Haridwar
          </span>
        )}
      </span>
    </span>
  );
}
