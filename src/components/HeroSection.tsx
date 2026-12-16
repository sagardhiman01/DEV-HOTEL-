import { Link } from 'react-router-dom';
import { MagneticPressButton } from './motion/MotionPrimitives';

interface HeroSectionProps {
  onBookRoom: () => void;
}

export function HeroSection({ onBookRoom }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--color-hero-ground)] py-[var(--space-2xl)] text-paper sm:py-[var(--space-3xl)]"
    >
      {/* Gently moving, lightly blurred natural exterior backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-backdrop-drift absolute inset-0" />
        <div className="hero-scrim-veil absolute inset-0" />
      </div>

      {/* Foreground Hero Content + Sharp Uncropped Exterior Frame */}
      <div className="container relative z-10 grid items-center gap-[var(--gap-columns)] lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <h1 className="hero-stagger font-display text-paper">
            AC and Non-AC stays, separate café
          </h1>

          <p className="hero-stagger lead mt-[var(--space-md)] text-paper-2">
            Four room tiers upstairs and an independent family café downstairs.
          </p>

          <div className="hero-stagger mt-[var(--space-lg)] flex flex-col items-stretch gap-3 sm:mt-[var(--space-xl)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-[var(--space-lg)]">
            <MagneticPressButton
              onClick={onBookRoom}
              className="atelier-btn atelier-btn--paper w-full sm:w-auto"
            >
              Reserve a room
            </MagneticPressButton>
            <Link
              to="/restaurant"
              className="inline-flex min-h-11 items-center justify-center text-base text-paper underline decoration-paper decoration-1 underline-offset-4 transition-colors hover:text-paper-3 sm:justify-start"
            >
              Visit the café menu
            </Link>
          </div>
        </div>

        <div className="hero-stagger min-w-0 lg:col-span-6">
          <figure className="hero-gallery-frame">
            <div className="atelier-photo aspect-[16/9] w-full">
              <img
                src="/images/hero-exterior.jpg"
                alt="Dev Hotel and Restaurant white facade with glowing red signage and ground-floor glass café"
                width={1408}
                height={768}
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between px-1 text-xs text-ink-2">
              <span>Dev Hotel and Restaurant exterior</span>
              <span className="text-muted">Hotel and ground-floor café</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
