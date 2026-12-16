import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Clock, Leaf } from '@phosphor-icons/react';
import {
  HOTEL_PROFILE,
  MENU_CATEGORIES,
  SAMPLE_MENU,
  type DishItem,
} from '../data/hotelData';
import { useShortlist } from '../context/shortlistCore';
import {
  DirectionalSlidePanel,
  ExpandingActionButton,
  MagneticPressButton,
  SlidingTabStrip,
} from './motion/MotionPrimitives';

interface RestaurantSectionProps {
  onReserveTable: () => void;
}

const MENU_TABS = MENU_CATEGORIES.map((category) => ({
  key: category,
  label: category,
}));

export function RestaurantSection({ onReserveTable }: RestaurantSectionProps) {
  const [activeCategory, setActiveCategory] = useState<DishItem['category']>(
    'North Indian and tandoor',
  );
  const [slideDir, setSlideDir] = useState(1);
  const { addItem, removeItem, hasItem } = useShortlist();

  const visibleDishes = SAMPLE_MENU.filter((dish) => dish.category === activeCategory).slice(0, 3);

  const handleCategoryChange = (key: DishItem['category'], dir: number) => {
    setSlideDir(dir);
    setActiveCategory(key);
  };

  return (
    <section
      id="restaurant"
      className="border-y border-ink bg-paper-2 py-[var(--section-gap)]"
    >
      <div className="container">
        <div className="grid items-center gap-[var(--gap-columns)] lg:grid-cols-12">
          <div className="reveal-up min-w-0 lg:col-span-5">
            <h2 className="font-display text-ink">{HOTEL_PROFILE.restaurantName}</h2>

            <p className="atelier-dropcap mt-[var(--space-lg)] text-base leading-relaxed text-ink-2">
              Operating as an independent ground-floor wing, our glass-front café and family
              restaurant serves fresh breakfast, artisanal coffee, North Indian tandoor plates, and
              evening snacks for both resident guests and highway travelers.
            </p>

            <dl className="atelier-ruled mt-[var(--space-xl)]">
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="flex items-center gap-2 text-muted">
                  <Clock size={16} weight="regular" aria-hidden="true" />
                  Kitchen hours
                </dt>
                <dd className="font-medium text-ink">{HOTEL_PROFILE.diningHours}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="flex items-center gap-2 text-muted">
                  <Coffee size={16} weight="regular" aria-hidden="true" />
                  Café lounge
                </dt>
                <dd className="font-medium text-ink">Separate entrance and seating</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <dt className="flex items-center gap-2 text-muted">
                  <Leaf size={16} weight="regular" aria-hidden="true" />
                  Preparation
                </dt>
                <dd className="font-medium text-ink">Fresh vegetarian family dining</dd>
              </div>
            </dl>

            <div className="mt-[var(--space-xl)] flex flex-wrap items-center gap-[var(--space-lg)]">
              <Link to="/restaurant" className="atelier-btn atelier-btn--quiet">
                Open full restaurant page
              </Link>
            </div>
          </div>

          <div className="reveal-up min-w-0 lg:col-span-7">
            <figure>
              <div className="atelier-photo aspect-[16/10] w-full">
                <img
                  src="/images/restaurant-cafe.jpg"
                  alt="Dev Cafe and Family Restaurant seating, marble tables, espresso counter, and served Indian thali"
                  width={1408}
                  height={768}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-[var(--space-sm)] text-sm text-ink-2">
                Separate glass-front café and dining room open daily for walk-ins and hotel guests.
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="reveal-up mt-[var(--space-3xl)]">
          <div className="flex flex-col justify-between gap-[var(--space-md)] border-t border-ink pt-[var(--space-lg)] lg:flex-row lg:items-end">
            <div>
              <h3 className="font-display text-ink">Sample café and dining menu</h3>
              <p className="mt-1 text-sm text-muted">
                Representative dishes from the kitchen; view all sixteen selections on the{' '}
                <Link to="/restaurant" className="atelier-link">
                  dedicated dining page
                </Link>
                .
              </p>
            </div>

            <SlidingTabStrip
              tabs={MENU_TABS}
              activeKey={activeCategory}
              onChange={handleCategoryChange}
              ariaLabel="Sample menu categories"
            />
          </div>

          <DirectionalSlidePanel
            panelKey={activeCategory}
            direction={slideDir}
            role="tabpanel"
            ariaLabel={activeCategory}
            className="atelier-ruled mt-[var(--space-lg)]"
          >
            {visibleDishes.map((dish) => {
              const saved = hasItem(dish.id);
              return (
                <div
                  key={dish.id}
                  className="grid items-center gap-2 py-5 sm:grid-cols-12 sm:gap-[var(--gap-columns)]"
                >
                  <div className="font-display text-lg font-normal text-ink sm:col-span-4">
                    {dish.name}
                  </div>
                  <div className="text-sm text-ink-2 sm:col-span-5">{dish.description}</div>
                  <div className="flex items-center justify-end sm:col-span-3">
                    <ExpandingActionButton
                      active={saved}
                      baseLabel="Save dish"
                      activeLabel="Saved"
                      extraLabel="to shortlist"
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
          </DirectionalSlidePanel>

          <div className="mt-[var(--space-xl)] flex flex-wrap items-center justify-between gap-4 border-t border-ink pt-[var(--space-lg)]">
            <p className="text-sm text-ink-2">
              Walk-in diners and hotel guests are seated daily from {HOTEL_PROFILE.diningHours}.
            </p>
            <div className="flex flex-wrap items-center gap-[var(--space-lg)]">
              <MagneticPressButton onClick={onReserveTable} className="atelier-btn">
                Reserve a dining table
              </MagneticPressButton>
              <Link to="/restaurant#menu" className="atelier-link text-sm">
                View all sixteen dishes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
