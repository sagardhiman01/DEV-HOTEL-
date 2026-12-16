import { useState } from 'react';
import { Snowflake, Fan, Check } from '@phosphor-icons/react';
import { ROOMS, STAY_FAQS, STAY_POLICIES, type RoomCategory, type RoomType } from '../data/hotelData';
import { usePageAnimations } from '../hooks/usePageAnimations';
import { useShortlist } from '../context/shortlistCore';
import { BookingContactSection } from '../components/BookingContactSection';
import {
  DirectionalSlidePanel,
  ExpandableDetails,
  ExpandingActionButton,
  MagneticPressButton,
  MorphPlusMinusIcon,
  SlidingTabStrip,
  SpotlightStockCard,
} from '../components/motion/MotionPrimitives';

interface RoomsPageProps {
  onSelectRoom: (room: RoomType) => void;
}

type FilterTab = 'ALL' | RoomCategory;

const ROOM_TABS = [
  { key: 'ALL' as const, label: 'All four rooms', stainClass: 'bg-ink' },
  { key: 'AC' as const, label: 'AC rooms (2)', stainClass: 'bg-[var(--stain-4)]' },
  { key: 'Non-AC' as const, label: 'Non-AC rooms (2)', stainClass: 'bg-[var(--stain-2)]' },
];

export function RoomsPage({ onSelectRoom }: RoomsPageProps) {
  usePageAnimations('rooms');
  const [filter, setFilter] = useState<FilterTab>('ALL');
  const [slideDir, setSlideDir] = useState(1);
  const [openFaq, setOpenFaq] = useState<string>(STAY_FAQS[0].id);

  const { addItem, removeItem, hasItem } = useShortlist();

  const visibleRooms =
    filter === 'ALL' ? ROOMS : ROOMS.filter((r) => r.category === filter);

  return (
    <>
      <section className="bg-paper pb-[var(--space-2xl)] pt-[var(--space-2xl)]">
        <div className="container">
          <div className="grid items-end gap-[var(--gap-columns)] border-t border-ink pt-[var(--space-lg)] lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="hero-stagger font-display text-ink">AC and Non-AC rooms</h1>
            </div>
            <div className="min-w-0 lg:col-span-5">
              <p className="hero-stagger lead text-ink-2">
                Four room categories tailored for highway rest and quiet family stays.
              </p>
            </div>
          </div>

          <div className="hero-stagger mt-[var(--space-xl)]">
            <SlidingTabStrip
              tabs={ROOM_TABS}
              activeKey={filter}
              onChange={(key, dir) => {
                setSlideDir(dir);
                setFilter(key);
              }}
              ariaLabel="Filter room categories"
            />
          </div>
        </div>
      </section>

      <section className="bg-paper pb-[var(--section-gap-s)]">
        <DirectionalSlidePanel
          panelKey={filter}
          direction={slideDir}
          className="container space-y-[var(--space-2xl)]"
        >
          {visibleRooms.map((room, idx) => {
            const isAC = room.category === 'AC';
            const saved = hasItem(room.id);
            return (
              <SpotlightStockCard
                id={room.id}
                key={room.id}
                className="reveal-up p-6 sm:p-10"
              >
                <div className="grid items-center gap-[var(--gap-columns)] lg:grid-cols-12">
                  <div className={`min-w-0 lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <figure className="atelier-photo aspect-[4/3] w-full">
                      <img
                        src={room.image}
                        alt={`${room.name} full room view`}
                        width={room.width}
                        height={room.height}
                        fetchPriority={idx === 0 ? 'high' : undefined}
                        loading={idx === 0 ? undefined : 'lazy'}
                        className="h-full w-full object-cover"
                      />
                    </figure>
                  </div>

                  <div className={`min-w-0 lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-3xl text-ink sm:text-4xl">{room.name}</h2>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-2">
                        {isAC ? (
                          <Snowflake size={16} weight="regular" aria-hidden="true" />
                        ) : (
                          <Fan size={16} weight="regular" aria-hidden="true" />
                        )}
                        {room.category}
                      </span>
                    </div>

                    <p className="mt-[var(--space-md)] text-base leading-relaxed text-ink-2">
                      {room.details}
                    </p>

                    <ul className="atelier-ruled mt-[var(--space-lg)] grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                      {room.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-center gap-2 py-2.5 text-sm text-ink">
                          <Check size={15} weight="regular" className="shrink-0 text-accent" aria-hidden="true" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-[var(--space-lg)] flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                      <MagneticPressButton
                        onClick={() => onSelectRoom(room)}
                        className="atelier-btn w-full sm:w-auto"
                      >
                        Reserve {room.shortName}
                      </MagneticPressButton>

                      <ExpandingActionButton
                        active={saved}
                        baseLabel="Save room"
                        activeLabel="Saved"
                        extraLabel="to shortlist"
                        onClick={() =>
                          saved
                            ? removeItem(room.id)
                            : addItem({
                                id: room.id,
                                kind: 'Room',
                                title: room.name,
                                subtitle: `${room.cooling}, ${room.bedType}`,
                              })
                        }
                      />
                    </div>
                  </div>
                </div>
              </SpotlightStockCard>
            );
          })}
        </DirectionalSlidePanel>
      </section>

      <section className="border-t border-ink bg-paper-2 py-[var(--section-gap-s)]">
        <div className="container">
          <div className="reveal-up">
            <h2 className="font-display text-ink">Room specifications at a glance</h2>
            <p className="lead mt-[var(--space-sm)] text-ink-2">
              Compare climate control, bedding, and ventilation across all four categories.
            </p>
          </div>

          <div className="reveal-up mt-[var(--space-xl)] overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink text-sm font-medium text-ink">
                  <th scope="col" className="py-3 pr-4">Room tier</th>
                  <th scope="col" className="py-3 pr-4">Cooling</th>
                  <th scope="col" className="py-3 pr-4">Bedding</th>
                  <th scope="col" className="py-3 pr-4">Ventilation</th>
                  <th scope="col" className="py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-sm text-ink-2">
                {ROOMS.map((room) => (
                  <tr key={room.id}>
                    <th scope="row" className="py-4 pr-4 font-medium text-ink">{room.name}</th>
                    <td className="py-4 pr-4">{room.cooling}</td>
                    <td className="py-4 pr-4">{room.bedType}</td>
                    <td className="py-4 pr-4">{room.ventilation}</td>
                    <td className="py-4 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectRoom(room)}
                        className="atelier-link cursor-pointer text-sm"
                      >
                        Inquire
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-paper py-[var(--section-gap-s)]">
        <div className="container grid gap-[var(--gap-columns)] lg:grid-cols-12">
          <div className="reveal-up min-w-0 lg:col-span-5">
            <h2 className="font-display text-ink">House stay policies</h2>
            <dl className="atelier-ruled mt-[var(--space-lg)]">
              {STAY_POLICIES.map((p) => (
                <div key={p.label} className="py-4">
                  <dt className="text-sm font-medium text-ink">{p.label}</dt>
                  <dd className="mt-1 text-sm text-ink-2">{p.value}</dd>
                  <dd className="mt-0.5 text-sm text-muted">{p.note}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal-up min-w-0 lg:col-span-7">
            <h2 className="font-display text-ink">Guest questions</h2>
            <div className="atelier-ruled mt-[var(--space-lg)]">
              {STAY_FAQS.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div key={item.id} className="py-2">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`ans-${item.id}`}
                      onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                      className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-base font-medium text-ink"
                    >
                      <span>{item.question}</span>
                      <MorphPlusMinusIcon open={isOpen} />
                    </button>
                    <ExpandableDetails open={isOpen} id={`ans-${item.id}`}>
                      <p className="pb-4 text-sm leading-relaxed text-ink-2">{item.answer}</p>
                    </ExpandableDetails>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <BookingContactSection />
    </>
  );
}
