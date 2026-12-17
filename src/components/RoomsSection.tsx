import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { Snowflake, Fan, Bed, Users, Check } from '@phosphor-icons/react';
import { ROOMS, type RoomCategory, type RoomType } from '../data/hotelData';
import { useShortlist } from '../context/shortlistCore';
import {
  DirectionalSlidePanel,
  ExpandableDetails,
  ExpandingActionButton,
  MagneticPressButton,
  MorphPlusMinusIcon,
  SlidingTabStrip,
  SpotlightStockCard,
} from './motion/MotionPrimitives';

gsap.registerPlugin(Flip);

interface RoomsSectionProps {
  onSelectRoom: (room: RoomType) => void;
}

type FilterTab = 'ALL' | RoomCategory;
type SortMode = 'default' | 'ac-first' | 'nonac-first';

const TABS = [
  { key: 'ALL' as const, label: 'All four rooms', stainClass: 'bg-accent' },
  { key: 'AC' as const, label: 'AC rooms (2)', stainClass: 'bg-accent' },
  { key: 'Non-AC' as const, label: 'Non-AC rooms (2)', stainClass: 'bg-muted' },
];

export function RoomsSection({ onSelectRoom }: RoomsSectionProps) {
  const [filter, setFilter] = useState<FilterTab>('ALL');
  const [slideDir, setSlideDir] = useState(1);
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const { addItem, removeItem, hasItem } = useShortlist();

  const handleFilterChange = (nextKey: FilterTab, dir: number) => {
    setSlideDir(dir);
    setFilter(nextKey);
  };

  const handleSortChange = (mode: SortMode) => {
    if (mode === sortMode) return;
    if (gridRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      flipStateRef.current = Flip.getState(gridRef.current.querySelectorAll('[data-room-card]'));
    }
    setSortMode(mode);
  };

  useLayoutEffect(() => {
    if (!flipStateRef.current) return;
    const state = flipStateRef.current;
    flipStateRef.current = null;
    Flip.from(state, {
      duration: 0.44,
      ease: 'power3.out',
      stagger: 0.04,
      overwrite: 'auto',
    });
  }, [sortMode]);

  const filtered = filter === 'ALL' ? ROOMS : ROOMS.filter((room) => room.category === filter);
  const visibleRooms = [...filtered].sort((a, b) => {
    if (sortMode === 'ac-first') return a.category === b.category ? 0 : a.category === 'AC' ? -1 : 1;
    if (sortMode === 'nonac-first')
      return a.category === b.category ? 0 : a.category === 'Non-AC' ? -1 : 1;
    return 0;
  });

  return (
    <section id="rooms" className="bg-paper py-[var(--section-gap-s)]">
      <div className="container">
        <div className="reveal-up flex flex-col justify-between gap-[var(--space-lg)] border-t border-rule pt-[var(--space-lg)] lg:flex-row lg:items-end">
          <div className="min-w-0">
            <h2 className="font-display text-ink">Four room tiers, AC and Non-AC</h2>
            <p className="lead mt-[var(--space-md)] text-ink-2">
              Deluxe and Standard accommodations maintained for families, pilgrims, and highway
              travelers.{' '}
              <Link to="/rooms" className="atelier-link">
                Compare room details
              </Link>
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <SlidingTabStrip
              tabs={TABS}
              activeKey={filter}
              onChange={handleFilterChange}
              ariaLabel="Filter rooms by air conditioning"
            />

            {filter === 'ALL' && (
              <div className="flex w-full flex-wrap items-center gap-2 text-xs text-muted sm:w-auto">
                <span>Order:</span>
                {(
                  [
                    { key: 'default', label: 'Featured' },
                    { key: 'ac-first', label: 'AC first' },
                    { key: 'nonac-first', label: 'Non-AC first' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSortChange(opt.key)}
                    className={`min-h-10 cursor-pointer rounded-[var(--radius-pill)] border px-3.5 py-1.5 transition-colors sm:min-h-8 sm:px-2.5 sm:py-1 ${
                      sortMode === opt.key
                        ? 'border-accent bg-accent text-accent-ink'
                        : 'border-rule bg-paper-2 text-ink-2 hover:border-accent'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <DirectionalSlidePanel panelKey={filter} direction={slideDir}>
          <div
            ref={gridRef}
            className="mt-[var(--space-2xl)] grid gap-x-[var(--gap-columns)] gap-y-[var(--space-2xl)] md:grid-cols-2"
          >
            {visibleRooms.map((room) => {
              const isAC = room.category === 'AC';
              const isExpanded = expandedId === room.id;
              const isSaved = hasItem(room.id);

              return (
                <div key={room.id} data-room-card={room.id}>
                  <SpotlightStockCard className="p-6 sm:p-8">
                    <div>
                      <figure className="atelier-photo aspect-[4/3] w-full">
                        <img
                          src={room.image}
                          alt={`${room.name} interior`}
                          width={room.width}
                          height={room.height}
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </figure>

                      <div className="mt-[var(--space-lg)] flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-ink">{room.name}</h3>
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-2">
                          {isAC ? (
                            <Snowflake size={16} weight="regular" aria-hidden="true" />
                          ) : (
                            <Fan size={16} weight="regular" aria-hidden="true" />
                          )}
                          {room.cooling}
                        </span>
                      </div>

                      <p className="mt-[var(--space-sm)] text-base text-ink-2">{room.summary}</p>

                      <dl className="atelier-ruled mt-[var(--space-lg)] grid grid-cols-2 gap-x-4">
                        <div className="py-3">
                          <dt className="flex items-center gap-1.5 text-sm text-muted">
                            <Bed size={15} weight="regular" aria-hidden="true" />
                            Bedding
                          </dt>
                          <dd className="mt-1 text-sm font-medium text-ink">{room.bedType}</dd>
                        </div>
                        <div className="py-3">
                          <dt className="flex items-center gap-1.5 text-sm text-muted">
                            <Users size={15} weight="regular" aria-hidden="true" />
                            Capacity
                          </dt>
                          <dd className="mt-1 text-sm font-medium text-ink">{room.occupancy}</dd>
                        </div>
                      </dl>

                      {/* 04 · Expanding Card Details */}
                      <ExpandableDetails open={isExpanded} id={`details-${room.id}`}>
                        <div className="border-t border-rule pt-4">
                          <p className="text-sm leading-relaxed text-ink-2">{room.details}</p>
                          <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                            {room.amenities.map((amenity) => (
                              <li
                                key={amenity}
                                className="flex items-center gap-2 text-xs text-ink"
                              >
                                <Check
                                  size={14}
                                  weight="regular"
                                  className="shrink-0 text-accent"
                                  aria-hidden="true"
                                />
                                <span>{amenity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </ExpandableDetails>
                    </div>

                    <div className="mt-[var(--space-md)] flex flex-col gap-3 border-t border-rule pt-[var(--space-md)] sm:flex-row sm:items-center sm:justify-between">
                      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={`details-${room.id}`}
                          onClick={() => setExpandedId(isExpanded ? null : room.id)}
                          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-pill)] border border-rule bg-paper px-3 text-sm text-ink-2 transition-colors hover:border-ink hover:text-ink sm:min-h-10"
                        >
                          <MorphPlusMinusIcon open={isExpanded} />
                          <span>{isExpanded ? 'Hide info' : 'Details'}</span>
                        </button>

                        <ExpandingActionButton
                          active={isSaved}
                          baseLabel="Save"
                          activeLabel="Saved"
                          extraLabel="to list"
                          onClick={() =>
                            isSaved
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

                      <MagneticPressButton
                        magnetic={false}
                        onClick={() => onSelectRoom(room)}
                        className="atelier-btn atelier-btn--quiet min-h-11 w-full px-5 text-sm sm:w-auto"
                      >
                        Book {room.shortName}
                      </MagneticPressButton>
                    </div>
                  </SpotlightStockCard>
                </div>
              );
            })}
          </div>
        </DirectionalSlidePanel>
      </div>
    </section>
  );
}
