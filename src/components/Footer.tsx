import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { CURRENT_YEAR, HOTEL_PROFILE } from '../data/hotelData';

export function Footer() {
  return (
    <footer className="border-t border-rule bg-paper-2 pb-24 pt-[var(--space-2xl)] text-sm text-ink-2 sm:py-[var(--space-2xl)]">
      <div className="container">
        <div className="grid gap-[var(--gap-columns)] md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" aria-label={`${HOTEL_PROFILE.name} home`} className="inline-block no-underline">
              <BrandLogo showSubline />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-2">
              Deluxe and Standard AC and Non-AC accommodations with an independent ground-floor café
              and family dining room.
            </p>
            <p className="mt-4 text-sm text-muted">
              Google Business Profile rating: {HOTEL_PROFILE.googleRating} from{' '}
              {HOTEL_PROFILE.googleReviewCount} reviews
            </p>
          </div>

          <div className="md:col-span-2">
            <span className="block font-medium text-ink">Stay</span>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to="/rooms" className="no-underline hover:text-accent">
                  All rooms
                </Link>
              </li>
              <li>
                <Link to="/rooms#deluxe-ac" className="no-underline hover:text-accent">
                  Deluxe AC
                </Link>
              </li>
              <li>
                <Link to="/rooms#standard-ac" className="no-underline hover:text-accent">
                  Standard AC
                </Link>
              </li>
              <li>
                <Link to="/rooms#deluxe-non-ac" className="no-underline hover:text-accent">
                  Deluxe Non-AC
                </Link>
              </li>
              <li>
                <Link to="/rooms#standard-non-ac" className="no-underline hover:text-accent">
                  Standard Non-AC
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <span className="block font-medium text-ink">Dining</span>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to="/restaurant" className="no-underline hover:text-accent">
                  Dev Café wing
                </Link>
              </li>
              <li>
                <Link to="/restaurant#menu" className="no-underline hover:text-accent">
                  Sample menu
                </Link>
              </li>
              <li>
                <Link to="/restaurant#sessions" className="no-underline hover:text-accent">
                  Kitchen hours
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <span className="block font-medium text-ink">Property</span>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to="/visit" className="no-underline hover:text-accent">
                  Gallery and directions
                </Link>
              </li>
              <li>
                <a
                  href={HOTEL_PROFILE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline hover:text-accent"
                >
                  Google Maps
                </a>
              </li>
              <li>
                <Link to="/visit#reserve" className="no-underline hover:text-accent">
                  Direct reservation desk
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-[var(--space-2xl)] flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-[var(--space-lg)] text-sm text-muted">
          <span>
            {HOTEL_PROFILE.name} {CURRENT_YEAR}
          </span>
          <span>Check-in {HOTEL_PROFILE.checkInTime}</span>
        </div>
      </div>
    </footer>
  );
}
