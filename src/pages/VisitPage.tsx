import { useState, useEffect } from 'react';
import { MagnifyingGlassPlus, X, CaretLeft, CaretRight } from '@phosphor-icons/react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/hotelData';
import { usePageAnimations } from '../hooks/usePageAnimations';
import { HoursAddressSection } from '../components/HoursAddressSection';
import { BookingContactSection } from '../components/BookingContactSection';
import {
  DirectionalSlidePanel,
  SlidingTabStrip,
  SpotlightStockCard,
} from '../components/motion/MotionPrimitives';

type GalleryFilter = 'All' | GalleryItem['category'];

const GALLERY_TABS = [
  { key: 'All' as const, label: 'All' },
  { key: 'Exterior' as const, label: 'Exterior' },
  { key: 'AC rooms' as const, label: 'AC rooms' },
  { key: 'Non-AC rooms' as const, label: 'Non-AC rooms' },
  { key: 'Restaurant and café' as const, label: 'Restaurant and café' },
];

export function VisitPage() {
  usePageAnimations('visit');
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [slideDir, setSlideDir] = useState(1);
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [lightboxDir, setLightboxDir] = useState(1);

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  const stepLightbox = (dir: number) => {
    if (!selected) return;
    const idx = visibleItems.findIndex((x) => x.id === selected.id);
    if (idx === -1) return;
    setLightboxDir(dir);
    setSelected(visibleItems[(idx + dir + visibleItems.length) % visibleItems.length]);
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <>
      <section className="bg-paper pb-[var(--space-2xl)] pt-[var(--space-2xl)]">
        <div className="container">
          <div className="grid items-end gap-[var(--gap-columns)] border-t border-rule pt-[var(--space-lg)] lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="hero-stagger font-display text-ink">Property gallery and visit guide</h1>
            </div>
            <div className="min-w-0 lg:col-span-5">
              <p className="hero-stagger lead text-ink-2">
                Inspect all four room tiers, the exterior driveway, and the ground-floor café.
              </p>
            </div>
          </div>

          <div className="hero-stagger mt-[var(--space-xl)]">
            <SlidingTabStrip
              tabs={GALLERY_TABS}
              activeKey={filter}
              onChange={(key, dir) => {
                setSlideDir(dir);
                setFilter(key);
              }}
              ariaLabel="Filter property photographs"
            />
          </div>

          <DirectionalSlidePanel
            panelKey={filter}
            direction={slideDir}
            className="mt-[var(--space-xl)] grid gap-[var(--gap-columns)] sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleItems.map((item, idx) => (
              <SpotlightStockCard key={item.id} className="p-4 sm:p-5">
                <figure>
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxDir(1);
                      setSelected(item);
                    }}
                    aria-label={`Open full view of ${item.title}`}
                    className="group relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-focus"
                  >
                    <div className="atelier-photo aspect-[4/3] w-full">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={item.width}
                        height={item.height}
                        fetchPriority={idx === 0 ? 'high' : undefined}
                        loading={idx === 0 ? undefined : 'lazy'}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-[var(--radius-pill)] border border-rule bg-paper text-ink opacity-90 transition-opacity group-hover:opacity-100"
                    >
                      <MagnifyingGlassPlus size={16} weight="regular" />
                    </span>
                  </button>
                  <figcaption className="mt-4">
                    <span className="font-display block text-lg text-ink">{item.title}</span>
                    <span className="mt-1 block text-sm text-ink-2">{item.caption}</span>
                  </figcaption>
                </figure>
              </SpotlightStockCard>
            ))}
          </DirectionalSlidePanel>
        </div>
      </section>

      <HoursAddressSection />
      <BookingContactSection />

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-[var(--color-hero-ground)]/85 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="panel-enter atelier-stock relative w-full max-w-4xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photograph preview"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border border-rule bg-paper text-ink hover:border-ink"
            >
              <X size={18} weight="regular" />
            </button>

            <DirectionalSlidePanel panelKey={selected.id} direction={lightboxDir}>
              <div className="atelier-photo max-h-[72vh] w-full">
                <img
                  src={selected.image}
                  alt={selected.title}
                  width={selected.width}
                  height={selected.height}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-ink">{selected.title}</h3>
                  <p className="mt-1 text-sm text-ink-2">{selected.caption}</p>
                </div>

                {visibleItems.length > 1 && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous photograph"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border border-rule bg-paper text-ink hover:border-ink"
                    >
                      <CaretLeft size={18} weight="regular" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Next photograph"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border border-rule bg-paper text-ink hover:border-ink"
                    >
                      <CaretRight size={18} weight="regular" />
                    </button>
                  </div>
                )}
              </div>
            </DirectionalSlidePanel>
          </div>
        </div>
      )}
    </>
  );
}
