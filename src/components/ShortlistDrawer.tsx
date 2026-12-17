import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import {
  X,
  DotsSixVertical,
  Trash,
  ArrowUp,
  ArrowDown,
  ArrowCounterClockwise,
  BookmarkSimple,
} from '@phosphor-icons/react';
import { useShortlist } from '../context/shortlistCore';
import { HOTEL_PROFILE } from '../data/hotelData';
import { AnimatedNumber, MagneticPressButton } from './motion/MotionPrimitives';

gsap.registerPlugin(Flip);

export function ShortlistDrawer() {
  const {
    items,
    drawerOpen,
    setDrawerOpen,
    removeItem,
    reorderItems,
    undoDelete,
    dismissUndo,
    lastDeleted,
  } = useShortlist();

  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'custom' | 'kind' | 'alpha'>('custom');
  const [copiedNote, setCopiedNote] = useState('');

  const listRef = useRef<HTMLUListElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const drawerPanelRef = useRef<HTMLDivElement | null>(null);
  const undoBarRef = useRef<HTMLDivElement | null>(null);

  // Capture Flip layout before any list mutation (drag-drop, sort, undo)
  const captureFlip = () => {
    if (!listRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    flipStateRef.current = Flip.getState(listRef.current.querySelectorAll('[data-flip-item]'));
  };

  useLayoutEffect(() => {
    if (!flipStateRef.current || !listRef.current) return;
    const state = flipStateRef.current;
    flipStateRef.current = null;
    Flip.from(state, {
      duration: 0.38,
      ease: 'power3.out',
      stagger: 0.03,
      overwrite: 'auto',
    });
  }, [items, sortBy]);

  // Interruptible drawer open/close animation
  useEffect(() => {
    const el = drawerPanelRef.current;
    if (!el || !drawerOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { x: 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.34, ease: 'power3.out', overwrite: 'auto' },
    );
  }, [drawerOpen]);

  // Escape closes drawer
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, setDrawerOpen]);

  // 13 · Animated Undo timer progress rule
  useEffect(() => {
    const bar = undoBarRef.current;
    if (!bar || !lastDeleted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.killTweensOf(bar);
    gsap.fromTo(
      bar,
      { scaleX: 1 },
      { scaleX: 0, duration: 6, ease: 'none', overwrite: 'auto' },
    );
  }, [lastDeleted]);

  const displayedItems =
    sortBy === 'custom'
      ? items
      : [...items].sort((a, b) =>
          sortBy === 'kind'
            ? a.kind.localeCompare(b.kind) || a.title.localeCompare(b.title)
            : a.title.localeCompare(b.title),
        );

  const handleDrop = (targetIdx: number) => {
    if (dragIndex === null || dragIndex === targetIdx) {
      setDragIndex(null);
      setOverIndex(null);
      return;
    }
    setSortBy('custom');
    captureFlip();
    reorderItems(dragIndex, targetIdx);
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleSort = (mode: 'custom' | 'kind' | 'alpha') => {
    captureFlip();
    setSortBy(mode);
  };

  const handleRemove = (id: string) => {
    captureFlip();
    removeItem(id);
  };

  const handleUndo = () => {
    captureFlip();
    undoDelete();
  };

  const handleSendShortlist = () => {
    if (items.length === 0) return;
    const summary = items.map((item, i) => `${i + 1}. ${item.title} (${item.kind})`).join('\n');
    if (HOTEL_PROFILE.whatsappDigits) {
      window.open(
        `https://wa.me/${HOTEL_PROFILE.whatsappDigits}?text=${encodeURIComponent(
          `Hello ${HOTEL_PROFILE.name}, here is my stay and dining shortlist:\n${summary}`,
        )}`,
        '_blank',
        'noopener',
      );
      setCopiedNote('Opened WhatsApp with your shortlist.');
      return;
    }
    navigator.clipboard?.writeText(summary).catch(() => {});
    setCopiedNote('Shortlist copied to clipboard; add WhatsApp digits in hotelData.ts to send directly.');
  };

  return (
    <>
      {/* Floating Shortlist Toggle Button (03 · Animated Counter + 05 · Magnetic + 01 · Press) */}
      <div className="fixed right-4 bottom-4 z-[var(--z-sticky)] sm:right-5 sm:bottom-5">
        <MagneticPressButton
          onClick={() => setDrawerOpen(true)}
          aria-label={`Open stay and dining shortlist with ${items.length} saved items`}
          className="atelier-btn min-h-11 px-4 text-sm shadow-lg sm:min-h-12 sm:px-5 sm:text-base"
        >
          <BookmarkSimple size={17} weight="regular" aria-hidden="true" />
          <span>Shortlist</span>
          <span className="ml-1 inline-flex min-w-6 items-center justify-center rounded-[var(--radius-pill)] bg-paper px-1.5 py-0.5 text-xs font-medium text-ink">
            <AnimatedNumber value={items.length} />
          </span>
        </MagneticPressButton>
      </div>

      {/* 13 · Animated Undo Toast */}
      {lastDeleted && (
        <div
          role="status"
          aria-live="polite"
          className="panel-enter fixed bottom-20 left-1/2 z-[var(--z-toast)] w-[min(92vw,420px)] -translate-x-1/2 rounded-[var(--radius-well)] border border-rule bg-paper-2 shadow-card"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
            <span className="text-ink-2">
              Removed <strong className="font-medium text-ink">{lastDeleted.item.title}</strong>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleUndo}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[var(--radius-pill)] border border-accent bg-accent px-3.5 text-xs font-medium text-accent-ink"
              >
                <ArrowCounterClockwise size={14} weight="regular" aria-hidden="true" />
                <span>Undo</span>
              </button>
              <button
                type="button"
                onClick={dismissUndo}
                aria-label="Dismiss undo notice"
                className="flex h-10 w-10 cursor-pointer items-center justify-center text-muted hover:text-ink"
              >
                <X size={15} weight="regular" />
              </button>
            </div>
          </div>
          <div
            ref={undoBarRef}
            aria-hidden="true"
            className="h-[2px] w-full origin-left bg-accent"
          />
        </div>
      )}

      {/* Drag-and-Drop Shortlist Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Stay and dining shortlist planner"
          className="fixed inset-0 z-[var(--z-modal)] flex justify-end bg-[var(--color-hero-ground)]/80"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            ref={drawerPanelRef}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between border-l border-rule bg-paper p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
                <div>
                  <h2 className="font-display text-2xl text-ink">Stay and dining shortlist</h2>
                  <p className="mt-1 text-sm text-ink-2">
                    Drag items to prioritize, sort cleanly, or remove with undo.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close shortlist drawer"
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border border-rule bg-card text-ink hover:border-ink"
                >
                  <X size={18} weight="regular" />
                </button>
              </div>

              {/* 10 · Animated Sort Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
                <span className="text-sm text-muted">
                  Saved (<AnimatedNumber value={items.length} />)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { key: 'custom', label: 'Custom order' },
                      { key: 'kind', label: 'By wing' },
                      { key: 'alpha', label: 'A to Z' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => handleSort(opt.key)}
                      className={`min-h-10 cursor-pointer rounded-[var(--radius-pill)] border px-3 text-xs font-medium transition-colors sm:min-h-8 sm:px-2.5 ${
                        sortBy === opt.key
                          ? 'border-accent bg-accent text-accent-ink'
                          : 'border-rule bg-card text-ink-2 hover:border-accent'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 11 · Drag and Drop Reorderable List */}
              {displayedItems.length === 0 ? (
                <p className="mt-8 text-sm text-muted">
                  No rooms or dishes saved yet. Use the Save button on any room or menu item to
                  plan your visit.
                </p>
              ) : (
                <ul ref={listRef} className="atelier-ruled mt-4 max-h-[54vh] overflow-y-auto">
                  {displayedItems.map((item, idx) => {
                    const isDragged = dragIndex === idx;
                    const isOver = overIndex === idx && dragIndex !== idx;
                    return (
                      <li
                        key={item.id}
                        data-flip-item={item.id}
                        draggable
                        onDragStart={() => {
                          setSortBy('custom');
                          setDragIndex(idx);
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          if (overIndex !== idx) setOverIndex(idx);
                        }}
                        onDrop={() => handleDrop(idx)}
                        onDragEnd={() => {
                          setDragIndex(null);
                          setOverIndex(null);
                        }}
                        className={`flex items-center justify-between gap-3 py-3.5 transition-colors ${
                          isDragged ? 'opacity-50' : ''
                        } ${isOver ? 'bg-paper-2' : ''}`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="cursor-grab text-muted active:cursor-grabbing"
                            title="Drag to reorder"
                          >
                            <DotsSixVertical size={18} weight="regular" />
                          </span>
                          <div className="min-w-0">
                            <span className="block truncate text-sm font-medium text-ink">
                              {item.title}
                            </span>
                            <span className="block truncate text-xs text-muted">
                              {item.kind}, {item.subtitle}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => {
                              setSortBy('custom');
                              captureFlip();
                              reorderItems(idx, idx - 1);
                            }}
                            aria-label={`Move ${item.title} up`}
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] text-ink-2 hover:bg-paper-2 disabled:opacity-30"
                          >
                            <ArrowUp size={15} weight="regular" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === displayedItems.length - 1}
                            onClick={() => {
                              setSortBy('custom');
                              captureFlip();
                              reorderItems(idx, idx + 1);
                            }}
                            aria-label={`Move ${item.title} down`}
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] text-ink-2 hover:bg-paper-2 disabled:opacity-30"
                          >
                            <ArrowDown size={15} weight="regular" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemove(item.id)}
                            aria-label={`Remove ${item.title}`}
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] text-muted hover:text-ink"
                          >
                            <Trash size={15} weight="regular" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="border-t border-rule pt-4">
              <MagneticPressButton
                onClick={handleSendShortlist}
                disabled={items.length === 0}
                className="atelier-btn w-full"
              >
                Share shortlist with reception
              </MagneticPressButton>
              <p className="mt-2 min-h-[1lh] text-xs text-ink-2" aria-live="polite">
                {copiedNote}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
