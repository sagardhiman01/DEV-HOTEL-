import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { Coffee, Clock, Leaf, ForkKnife } from '@phosphor-icons/react';
import {
  DINING_SESSIONS,
  HOTEL_PROFILE,
  MENU_CATEGORIES,
  SAMPLE_MENU,
  type DishItem,
} from '../data/hotelData';
import { usePageAnimations } from '../hooks/usePageAnimations';
import { useShortlist } from '../context/shortlistCore';
import { BookingContactSection } from '../components/BookingContactSection';
import {
  DirectionalSlidePanel,
  ExpandingActionButton,
  MagneticPressButton,
  SlidingTabStrip,
} from '../components/motion/MotionPrimitives';

gsap.registerPlugin(Flip);

interface RestaurantPageProps {
  onReserveTable: () => void;
}

const MENU_TABS = MENU_CATEGORIES.map((category) => ({
  key: category,
  label: category,
}));

export function RestaurantPage({ onReserveTable }: RestaurantPageProps) {
  usePageAnimations('restaurant');
  const [activeCategory, setActiveCategory] = useState<DishItem['category']>('Café and breakfast');
  const [slideDir, setSlideDir] = useState(1);
  const [sortOrder, setSortOrder] = useState<'kitchen' | 'alpha'>('kitchen');

  const menuListRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const { addItem, removeItem, hasItem } = useShortlist();

  const handleSort = (next: 'kitchen' | 'alpha') => {
    if (next === sortOrder) return;
    if (menuListRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      flipStateRef.current = Flip.getState(menuListRef.current.querySelectorAll('[data-dish-row]'));
    }
    setSortOrder(next);
  };

  useLayoutEffect(() => {
    if (!flipStateRef.current) return;
    const state = flipStateRef.current;
    flipStateRef.current = null;
    Flip.from(state, {
      duration: 0.36,
      ease: 'power3.out',
      stagger: 0.03,
      overwrite: 'auto',
    });
  }, [sortOrder]);

  const rawDishes = SAMPLE_MENU.filter((dish) => dish.category === activeCategory);
  const visibleDishes =
    sortOrder === 'kitchen'
      ? rawDishes
      : [...rawDishes].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <section className="bg-paper pb-[var(--space-2xl)] pt-[var(--space-2xl)]">
        <div className="container">
          <div className="grid items-end gap-[var(--gap-columns)] border-t border-rule pt-[var(--space-lg)] lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="hero-stagger font-display text-ink">{HOTEL_PROFILE.restaurantName}</h1>
            </div>
            <div className="min-w-0 lg:col-span-5">
              <p className="hero-stagger lead text-ink-2">
                An independent ground-floor glass café open daily for walk-ins and guests.
              </p>
            </div>
          </div>

          <figure className="hero-stagger atelier-photo mt-[var(--space-xl)] aspect-[16/9] max-h-[540px] w-full">
            <img
              src="/images/profile/dining-hall.jpg"
              alt="Dev Café and Family Restaurant dining tables, cushioned seating, and ceiling fans"
              width={1080}
              height={720}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </figure>
        </div>
      </section>

      <section id="sessions" className="restaurant-band py-[var(--section-gap-s)]">
        <div className="container grid gap-[var(--gap-columns)] lg:grid-cols-12">
          <div className="reveal-up min-w-0 lg:col-span-5">
            <h2 className="font-display text-ink">Independent café and dining wing</h2>
            <p className="atelier-dropcap mt-[var(--space-lg)] text-base leading-relaxed text-ink-2">
              Designed with its own street-facing glass entrance on the ground floor, the café
              operates separately from the upstairs guest rooms so highway travelers can stop for
              fresh coffee, breakfast, or family dinner without entering the residential wing.
            </p>

            <dl className="atelier-ruled mt-[var(--space-xl)]">
              <div className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <dt className="flex items-center gap-2 text-muted">
                  <Clock size={16} weight="regular" aria-hidden="true" />
                  Daily service
                </dt>
                <dd className="font-medium text-ink">{HOTEL_PROFILE.diningHours}</dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <dt className="flex items-center gap-2 text-muted">
                  <Coffee size={16} weight="regular" aria-hidden="true" />
                  Coffee and snacks
                </dt>
                <dd className="font-medium text-ink">Fresh espresso and chai counter</dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <dt className="flex items-center gap-2 text-muted">
                  <ForkKnife size={16} weight="regular" aria-hidden="true" />
                  Family seating
                </dt>
                <dd className="font-medium text-ink">Glass-top tables &amp; cushioned seating</dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <dt className="flex items-center gap-2 text-muted">
                  <Leaf size={16} weight="regular" aria-hidden="true" />
                  Kitchen standard
                </dt>
                <dd className="font-medium text-ink">Freshly cooked vegetarian fare</dd>
              </div>
            </dl>
          </div>

          <div className="reveal-up min-w-0 lg:col-span-7">
            <h3 className="font-display text-ink">Daily meal sessions</h3>
            <div className="atelier-ruled mt-[var(--space-lg)]">
              {DINING_SESSIONS.map((item) => (
                <div
                  key={item.session}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-[var(--gap-columns)]"
                >
                  <div className="font-medium text-ink sm:col-span-4">{item.session}</div>
                  <div className="num text-sm text-ink-2 sm:col-span-3">{item.hours}</div>
                  <div className="text-sm text-muted sm:col-span-5">{item.focus}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="bg-paper py-[var(--section-gap-s)]">
        <div className="container">
          <div className="reveal-up flex flex-col justify-between gap-[var(--space-md)] border-t border-rule pt-[var(--space-lg)] lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-ink">Full sample menu ledger</h2>
              <p className="lead mt-[var(--space-sm)] text-ink-2">
                Browse representative selections across breakfast, tandoor, wok snacks, and
                beverages.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <SlidingTabStrip
                tabs={MENU_TABS}
                activeKey={activeCategory}
                onChange={(key, dir) => {
                  setSlideDir(dir);
                  setActiveCategory(key);
                }}
                ariaLabel="Full menu categories"
              />

              <div className="flex w-full flex-wrap items-center gap-2 text-xs text-muted sm:w-auto">
                <span>Sort:</span>
                {(
                  [
                    { key: 'kitchen', label: 'Kitchen order' },
                    { key: 'alpha', label: 'A to Z' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSort(opt.key)}
                    className={`min-h-10 cursor-pointer rounded-[var(--radius-pill)] border px-3.5 py-1.5 transition-colors sm:min-h-8 sm:px-2.5 sm:py-1 ${
                      sortOrder === opt.key
                        ? 'border-accent bg-accent text-accent-ink'
                        : 'border-rule bg-paper-2 text-ink-2 hover:border-accent'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <DirectionalSlidePanel
            panelKey={activeCategory}
            direction={slideDir}
            role="tabpanel"
            ariaLabel={activeCategory}
          >
            <div ref={menuListRef} className="atelier-ruled mt-[var(--space-xl)]">
              {visibleDishes.map((dish) => {
                const saved = hasItem(dish.id);
                return (
                  <div
                    key={dish.id}
                    data-dish-row={dish.id}
                    className="grid items-center gap-2 py-5 sm:grid-cols-12 sm:gap-[var(--gap-columns)]"
                  >
                    <div className="font-display text-xl font-normal text-ink sm:col-span-4">
                      {dish.name}
                    </div>
                    <div className="text-sm text-ink-2 sm:col-span-4">{dish.description}</div>
                    <div className="text-sm text-muted sm:col-span-2">{dish.servingNote}</div>
                    <div className="flex items-center justify-start pt-1 sm:col-span-2 sm:justify-end sm:pt-0">
                      <ExpandingActionButton
                        active={saved}
                        baseLabel="Save"
                        activeLabel="Saved"
                        extraLabel="to list"
                        onClick={() =>
                          saved
                            ? removeItem(dish.id)
                            : addItem({
                                id: dish.id,
                                kind: 'Dish',
                                title: dish.name,
                                subtitle: dish.category,
                              })
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </DirectionalSlidePanel>

          <div className="mt-[var(--space-xl)] flex flex-col items-stretch gap-4 border-t border-rule pt-[var(--space-lg)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <p className="text-sm text-ink-2">
              Family booths and café seating are open daily from {HOTEL_PROFILE.diningHours}.
            </p>
            <MagneticPressButton onClick={onReserveTable} className="atelier-btn w-full sm:w-auto">
              Reserve a dining table
            </MagneticPressButton>
          </div>
        </div>
      </section>

      <BookingContactSection />
    </>
  );
}
