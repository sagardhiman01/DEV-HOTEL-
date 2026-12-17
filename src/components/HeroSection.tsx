import { Link } from 'react-router-dom';
import { HOTEL_PROFILE } from '../data/hotelData';
import { MagneticPressButton } from './motion/MotionPrimitives';

interface HeroSectionProps {
  onBookRoom: () => void;
}

export function HeroSection({ onBookRoom }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--color-hero-ground)] py-[var(--space-2xl)] text-ink sm:py-[var(--space-3xl)]"
    >
      {/* Gently moving, lightly blurred real property exterior backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-backdrop-drift absolute inset-0" />
        <div className="hero-scrim-veil absolute inset-0" />
      </div>

      {/* Foreground Hero Content + Framed Real Exterior Photograph */}
      <div className="container relative z-10 grid items-center gap-[var(--gap-columns)] lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <h1 className="hero-stagger font-display text-ink">
            AC &amp; Non-AC stays, separate family café
          </h1>

          <p className="hero-stagger lead mt-[var(--space-md)] text-ink-2">
            Opposite Patanjali Yog Peeth, Haridwar. Rooms upstairs, café downstairs.
          </p>

          <div className="hero-stagger mt-[var(--space-lg)] flex flex-col items-stretch gap-3 sm:mt-[var(--space-xl)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-[var(--space-lg)]">
            <MagneticPressButton onClick={onBookRoom} className="atelier-btn w-full sm:w-auto">
              Reserve a room
            </MagneticPressButton>
            <Link
              to="/restaurant"
              className="atelier-link inline-flex min-h-11 items-center justify-center text-base sm:justify-start"
            >
              Visit the café menu
            </Link>
          </div>
        </div>

        <div className="hero-stagger min-w-0 lg:col-span-6">
          <figure className="hero-gallery-frame">
            <div className="atelier-photo aspect-[3/2] w-full">
              <img
                src="/images/profile/exterior-facade.jpg"
                alt="Dev Hotel & Restaurant exterior showing the reception wing, main hotel block, and ground-floor café on NH 334"
                width={1080}
                height={720}
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-ink-2">
              <span>{HOTEL_PROFILE.shortAddress}</span>
              <span className="text-muted">Rated {HOTEL_PROFILE.googleRating} on Google</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
