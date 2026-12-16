import { MapPin, Phone, NavigationArrow } from '@phosphor-icons/react';
import { HOTEL_PROFILE, PROPERTY_HOURS } from '../data/hotelData';

export function HoursAddressSection() {
  return (
    <section id="hours" className="bg-paper py-[var(--section-gap-s)]">
      <div className="container">
        <div className="grid gap-[var(--gap-columns)] border-t border-ink pt-[var(--space-lg)] lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <h2 className="font-display text-ink">Hours and address</h2>
            <p className="mt-[var(--space-md)] text-base text-ink-2">
              Front desk reception operates continuously for room check-ins, while the café welcomes
              diners throughout the day.
            </p>

            <div className="mt-[var(--space-xl)] space-y-4 border-t border-rule pt-[var(--space-lg)]">
              <div className="flex items-start gap-3">
                <MapPin size={18} weight="regular" className="mt-1 shrink-0 text-ink-2" aria-hidden="true" />
                <div className="text-sm leading-relaxed text-ink-2">
                  <span className="block font-medium text-ink">Property address</span>
                  <span className="atelier-fill mt-1 inline-block" data-fill="address">
                    {HOTEL_PROFILE.addressSlot}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} weight="regular" className="mt-1 shrink-0 text-ink-2" aria-hidden="true" />
                <div className="text-sm leading-relaxed text-ink-2">
                  <span className="block font-medium text-ink">Reception desk phone</span>
                  <span className="atelier-fill mt-1 inline-block" data-fill="phone">
                    {HOTEL_PROFILE.phoneSlot}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={HOTEL_PROFILE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-link inline-flex items-center gap-1.5 text-sm"
                >
                  <NavigationArrow size={15} weight="regular" aria-hidden="true" />
                  <span>Find on Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <table className="w-full border-collapse text-left">
              <thead className="sr-only sm:not-sr-only">
                <tr className="border-b border-ink text-sm font-medium text-ink">
                  <th scope="col" className="py-3 pr-4">
                    Service
                  </th>
                  <th scope="col" className="py-3 pr-4">
                    Schedule and detail
                  </th>
                  <th scope="col" className="py-3 text-right">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-sm text-ink-2">
                {PROPERTY_HOURS.map((row) => (
                  <tr key={row.label} className="block py-4 sm:table-row sm:py-0">
                    <th scope="row" className="block font-medium text-ink sm:table-cell sm:py-4 sm:pr-4">
                      {row.label}
                    </th>
                    <td className="mt-1 block sm:mt-0 sm:table-cell sm:py-4 sm:pr-4">{row.value}</td>
                    <td className="mt-0.5 block text-left text-muted sm:mt-0 sm:table-cell sm:py-4 sm:text-right">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
