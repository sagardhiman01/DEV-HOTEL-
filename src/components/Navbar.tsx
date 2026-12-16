import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { HOTEL_PROFILE } from '../data/hotelData';
import {
  AnimatedNumber,
  MagneticPressButton,
  MorphMenuIcon,
} from './motion/MotionPrimitives';

interface NavbarProps {
  onOpenBooking: (mode?: 'room' | 'table', roomId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Overview', to: '/' },
  { label: 'Rooms', to: '/rooms' },
  { label: 'Restaurant and café', to: '/restaurant' },
  { label: 'Visit and gallery', to: '/visit' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 44);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-[var(--z-sticky-nav)] border-b border-rule bg-paper">
      <div
        aria-hidden="true"
        className="scroll-progress-bar h-[2px] w-full bg-accent"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {!scrolled && (
        <div className="border-b border-rule bg-paper-2">
          <div className="container flex flex-wrap items-center justify-between gap-2 py-2 text-sm text-ink-2">
            <span>
              Rated{' '}
              <strong className="font-medium text-ink">
                <AnimatedNumber value={Number(HOTEL_PROFILE.googleRating)} decimals={1} />
              </strong>{' '}
              from <AnimatedNumber value={HOTEL_PROFILE.googleReviewCount} /> Google reviews
            </span>
            <span className="hidden sm:inline">Café open {HOTEL_PROFILE.diningHours}</span>
          </div>
        </div>
      )}

      <nav
        aria-label="Primary navigation"
        className="container flex min-h-16 items-center justify-between gap-6"
      >
        <Link
          to="/"
          aria-label={`${HOTEL_PROFILE.name} home`}
          className="font-display text-lg font-normal tracking-tight text-ink no-underline whitespace-nowrap sm:text-xl"
        >
          {HOTEL_PROFILE.name}
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm whitespace-nowrap transition-colors ${
                    isActive
                      ? 'font-medium text-ink underline decoration-accent decoration-1 underline-offset-4'
                      : 'font-normal text-ink-2 no-underline hover:text-accent'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center lg:flex">
          <MagneticPressButton
            onClick={() => onOpenBooking('room')}
            className="atelier-btn atelier-btn--quiet min-h-11 px-5 text-sm"
          >
            Book a stay
          </MagneticPressButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-rule bg-paper text-ink lg:hidden"
        >
          <MorphMenuIcon open={mobileOpen} />
        </button>
      </nav>

      {mobileOpen && (
        <div className="panel-enter border-t border-rule bg-paper lg:hidden">
          <div className="container py-4">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block py-2.5 text-base no-underline ${
                        isActive ? 'font-medium text-accent' : 'text-ink hover:text-accent'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-rule pt-4">
              <MagneticPressButton
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking('room');
                }}
                className="atelier-btn w-full"
              >
                Book a stay
              </MagneticPressButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
