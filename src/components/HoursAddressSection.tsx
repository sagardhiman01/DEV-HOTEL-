import { MapPin, Phone, Star, ArrowUpRight } from '@phosphor-icons/react';
import { GOOGLE_REVIEWS, HOTEL_PROFILE, PROPERTY_HOURS } from '../data/hotelData';
import { SpotlightStockCard } from './motion/MotionPrimitives';

export function HoursAddressSection() {
  const primaryTel = HOTEL_PROFILE.phoneSlot.replace(/\s+/g, '');
  const secondaryTel = HOTEL_PROFILE.secondaryPhone.replace(/[^\d+]/g, '');

  return (
    <section id="visit" className="bg-paper py-[var(--section-gap)]">
      <div className="container">
        <div className="grid gap-[var(--gap-columns)] lg:grid-cols-12">
          <div className="reveal-up min-w-0 lg:col-span-5">
            <h2 className="font-display text-ink">Hours, address &amp; verified desk details</h2>
            <p className="mt-[var(--space-md)] max-w-md text-base leading-relaxed text-ink-2">
              Located directly opposite Patanjali Yog Peeth on NH 334, Delhi - Haridwar Road, with
              paved forecourt parking beside reception.
            </p>

            <div className="mt-[var(--space-lg)] flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`tel:${primaryTel}`}
                className="atelier-btn w-full sm:w-auto"
              >
                <Phone size={16} weight="regular" aria-hidden="true" />
                <span>Call {HOTEL_PROFILE.phoneSlot}</span>
              </a>
              <a
                href={HOTEL_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-btn atelier-btn--quiet w-full sm:w-auto"
              >
                <MapPin size={16} weight="regular" aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="reveal-up min-w-0 lg:col-span-7">
            <dl className="atelier-ruled">
              {PROPERTY_HOURS.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-[var(--gap-columns)]"
                >
                  <dt className="text-sm font-medium text-ink sm:col-span-5">{row.label}</dt>
                  <dd className="text-sm text-ink-2 sm:col-span-4">{row.value}</dd>
                  <dd className="text-sm text-muted sm:col-span-3 sm:text-right">{row.note}</dd>
                </div>
              ))}

              <div className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-[var(--gap-columns)]">
                <dt className="text-sm font-medium text-ink sm:col-span-5">Highway address</dt>
                <dd className="text-sm text-ink-2 sm:col-span-7">
                  {HOTEL_PROFILE.addressSlot}
                  <span className="mt-1 block text-xs text-muted">
                    Plus Code: {HOTEL_PROFILE.plusCode}
                  </span>
                </dd>
              </div>

              <div className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-[var(--gap-columns)]">
                <dt className="text-sm font-medium text-ink sm:col-span-5">Desk phone lines</dt>
                <dd className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-2 sm:col-span-7">
                  <a href={`tel:${primaryTel}`} className="atelier-link">
                    {HOTEL_PROFILE.phoneSlot}
                  </a>
                  <a href={`tel:${secondaryTel}`} className="atelier-link">
                    {HOTEL_PROFILE.secondaryPhone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Verified Google Reviews Row */}
        <div className="reveal-up mt-[var(--space-2xl)] border-t border-rule pt-[var(--space-xl)]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl text-ink sm:text-3xl">
                Guest reviews from Google Business Profile
              </h3>
              <p className="mt-1 text-sm text-ink-2">
                Rated {HOTEL_PROFILE.googleRating} out of 5 across {HOTEL_PROFILE.googleReviewCount}{' '}
                verified guest reviews near Patanjali Yog Peeth.
              </p>
            </div>
            <a
              href={HOTEL_PROFILE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="atelier-link text-sm"
            >
              Read all reviews on Google
            </a>
          </div>

          <div className="mt-[var(--space-lg)] grid gap-[var(--gap-columns)] md:grid-cols-2 lg:grid-cols-3">
            {GOOGLE_REVIEWS.slice(0, 3).map((review) => (
              <SpotlightStockCard key={review.id} className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-1 text-accent" aria-label="5 out of 5 stars">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={15} weight="fill" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-ink-2">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-rule pt-3 text-xs text-muted">
                  <span className="font-medium text-ink">{review.author}</span> ({review.timing})
                </figcaption>
              </SpotlightStockCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
