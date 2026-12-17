import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(Flip);

const isReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* -------------------------------------------------------------------------
 * 01 · Button Press + 05 · Magnetic Button + 12 · Interruptible
 * ---------------------------------------------------------------------- */
interface MagneticPressButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  magnetic?: boolean;
  children: ReactNode;
}

const isCoarsePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: coarse)').matches;

export function MagneticPressButton({
  magnetic = true,
  className = '',
  children,
  type = 'button',
  ...rest
}: MagneticPressButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el || !magnetic || isReducedMotion() || isCoarsePointer()) return;
    xToRef.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    yToRef.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
    return () => {
      gsap.killTweensOf(el);
    };
  }, [magnetic]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!magnetic || isReducedMotion() || isCoarsePointer() || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
    xToRef.current?.(Math.max(-7, Math.min(7, dx)));
    yToRef.current?.(Math.max(-5, Math.min(5, dy)));
  };

  const handlePointerLeave = () => {
    if (!btnRef.current || isReducedMotion()) return;
    xToRef.current?.(0);
    yToRef.current?.(0);
    gsap.to(btnRef.current, { scale: 1, duration: 0.22, ease: 'power2.out', overwrite: 'auto' });
  };

  const handlePointerDown = () => {
    if (!btnRef.current || isReducedMotion()) return;
    gsap.to(btnRef.current, { scale: 0.96, duration: 0.1, ease: 'power2.out', overwrite: 'auto' });
  };

  const handlePointerUp = () => {
    if (!btnRef.current || isReducedMotion()) return;
    gsap.to(btnRef.current, { scale: 1, duration: 0.28, ease: 'back.out(2)', overwrite: 'auto' });
  };

  return (
    <button
      ref={btnRef}
      type={type}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------
 * 02 · Sliding Tab Indicator + 12 · Interruptible
 * ---------------------------------------------------------------------- */
export interface TabOption<T extends string> {
  key: T;
  label: string;
  stainClass?: string;
}

interface SlidingTabStripProps<T extends string> {
  tabs: readonly TabOption<T>[];
  activeKey: T;
  onChange: (key: T, direction: number) => void;
  ariaLabel: string;
  variant?: 'pill' | 'underline';
}

export function SlidingTabStrip<T extends string>({
  tabs,
  activeKey,
  onChange,
  ariaLabel,
  variant = 'pill',
}: SlidingTabStripProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hasMounted = useRef(false);

  const positionIndicator = (immediate: boolean) => {
    const activeBtn = tabRefs.current[activeKey];
    const indicator = indicatorRef.current;
    if (!activeBtn || !indicator) return;

    const left = activeBtn.offsetLeft;
    const top = activeBtn.offsetTop;
    const width = activeBtn.offsetWidth;
    const height = activeBtn.offsetHeight;

    if (immediate || isReducedMotion()) {
      gsap.set(indicator, {
        x: left,
        y: variant === 'pill' ? top : top + height - 2,
        width,
        height: variant === 'pill' ? height : 2,
        opacity: 1,
      });
    } else {
      gsap.to(indicator, {
        x: left,
        y: variant === 'pill' ? top : top + height - 2,
        width,
        height: variant === 'pill' ? height : 2,
        opacity: 1,
        duration: 0.34,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  useLayoutEffect(() => {
    positionIndicator(!hasMounted.current);
    hasMounted.current = true;
  });

  useEffect(() => {
    const container = containerRef.current;
    const onResize = () => positionIndicator(true);
    window.addEventListener('resize', onResize);
    let ro: ResizeObserver | null = null;
    if (container && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => positionIndicator(true));
      ro.observe(container);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  });

  const handleSelect = (key: T) => {
    if (key === activeKey) return;
    const prevIdx = tabs.findIndex((t) => t.key === activeKey);
    const nextIdx = tabs.findIndex((t) => t.key === key);
    const direction = nextIdx >= prevIdx ? 1 : -1;
    onChange(key, direction);
  };

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative flex w-full flex-wrap gap-1.5 sm:inline-flex sm:w-auto lg:flex-nowrap ${
        variant === 'pill'
          ? 'rounded-[var(--radius-well)] border border-rule bg-card p-1'
          : 'border-b border-rule pb-1'
      }`}
    >
      <span
        ref={indicatorRef}
        aria-hidden="true"
        className={
          variant === 'pill'
            ? 'pointer-events-none absolute top-0 left-0 rounded-[var(--radius-btn)] bg-accent'
            : 'pointer-events-none absolute top-0 left-0 h-[2px] bg-accent'
        }
        style={{ opacity: 0 }}
      />

      {tabs.map((tab) => {
        const active = tab.key === activeKey;
        return (
          <button
            key={tab.key}
            ref={(el) => {
              tabRefs.current[tab.key] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => handleSelect(tab.key)}
            className={`relative z-10 inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-btn)] px-3.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 sm:min-h-10 sm:flex-none sm:px-4 ${
              variant === 'pill'
                ? active
                  ? 'text-accent-ink'
                  : 'text-ink-2 hover:text-ink'
                : active
                  ? 'text-ink'
                  : 'text-muted hover:text-ink'
            }`}
          >
            {tab.stainClass && (
              <span
                aria-hidden="true"
                className={`h-3 w-1 rounded-[var(--space-3xs)] ${
                  active && variant === 'pill' ? 'bg-accent-ink' : tab.stainClass
                }`}
              />
            )}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------
 * 03 · Number Counter + 12 · Interruptible
 * ---------------------------------------------------------------------- */
interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  className?: string;
}

export function AnimatedNumber({ value, decimals = 0, className = '' }: AnimatedNumberProps) {
  const [display, setDisplay] = useState(value);
  const proxyRef = useRef({ val: value });
  const mountedRef = useRef(false);

  useEffect(() => {
    if (isReducedMotion()) {
      proxyRef.current.val = value;
      return;
    }

    // On initial mount count smoothly from a gentle offset for hero metrics
    if (!mountedRef.current) {
      mountedRef.current = true;
      if (value > 1) {
        proxyRef.current.val = Math.max(0, Number((value * 0.65).toFixed(decimals)));
      }
    }

    const tween = gsap.to(proxyRef.current, {
      val: value,
      duration: 0.65,
      ease: 'power3.out',
      overwrite: 'auto',
      onUpdate: () => {
        setDisplay(Number(proxyRef.current.val.toFixed(decimals)));
      },
    });

    return () => {
      tween.kill();
    };
  }, [value, decimals]);

  const rendered = isReducedMotion() ? value : display;
  return <span className={`num ${className}`}>{rendered.toFixed(decimals)}</span>;
}

/* -------------------------------------------------------------------------
 * 04 · Expanding Card Details + 12 · Interruptible
 * ---------------------------------------------------------------------- */
interface ExpandableDetailsProps {
  open: boolean;
  id?: string;
  children: ReactNode;
}

export function ExpandableDetails({ open, id, children }: ExpandableDetailsProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    if (firstRender.current) {
      firstRender.current = false;
      gsap.set(el, {
        height: open ? 'auto' : 0,
        opacity: open ? 1 : 0,
        overflow: 'hidden',
      });
      return;
    }

    gsap.killTweensOf(el);

    if (isReducedMotion()) {
      gsap.set(el, {
        height: open ? 'auto' : 0,
        opacity: open ? 1 : 0,
      });
      return;
    }

    if (open) {
      gsap.fromTo(
        el,
        { height: el.offsetHeight, opacity: 0 },
        {
          height: 'auto',
          opacity: 1,
          duration: 0.36,
          ease: 'power3.out',
          overwrite: 'auto',
        },
      );
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.26,
        ease: 'power2.inOut',
        overwrite: 'auto',
      });
    }
  }, [open]);

  return (
    <div ref={wrapRef} id={id} aria-hidden={!open}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------
 * 06 · Mouse Spotlight Card + 12 · Interruptible
 * ---------------------------------------------------------------------- */
interface SpotlightStockCardProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SpotlightStockCard({ children, className = '', id }: SpotlightStockCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (isReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    cardRef.current.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--spot-opacity', '0');
  };

  return (
    <article
      ref={cardRef}
      id={id}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`atelier-stock atelier-spotlight ${className}`}
    >
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </article>
  );
}

/* -------------------------------------------------------------------------
 * 07 · Icon Morphing Primitives
 * ---------------------------------------------------------------------- */
export function MorphMenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line
        x1="3"
        y1="6"
        x2="17"
        y2="6"
        className="origin-center transition-transform duration-200"
        style={{
          transform: open ? 'translateY(4px) rotate(45deg)' : 'translateY(0) rotate(0deg)',
        }}
      />
      <line
        x1="3"
        y1="10"
        x2="17"
        y2="10"
        className="transition-opacity duration-150"
        style={{ opacity: open ? 0 : 1 }}
      />
      <line
        x1="3"
        y1="14"
        x2="17"
        y2="14"
        className="origin-center transition-transform duration-200"
        style={{
          transform: open ? 'translateY(-4px) rotate(-45deg)' : 'translateY(0) rotate(0deg)',
        }}
      />
    </svg>
  );
}

export function MorphPlusMinusIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <line x1="3" y1="8" x2="13" y2="8" />
      <line
        x1="8"
        y1="3"
        x2="8"
        y2="13"
        className="origin-center transition-transform duration-200"
        style={{
          transform: open ? 'rotate(90deg) scaleY(0)' : 'rotate(0deg) scaleY(1)',
        }}
      />
    </svg>
  );
}

export function MorphSaveCheckIcon({ saved }: { saved: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {saved ? (
        <path d="M3.2 8.5 L6.4 11.7 L12.8 4.8" />
      ) : (
        <>
          <line x1="8" y1="3.5" x2="8" y2="12.5" />
          <line x1="3.5" y1="8" x2="12.5" y2="8" />
        </>
      )}
    </svg>
  );
}

/* -------------------------------------------------------------------------
 * 08 · Expanding Button + 01 · Press + 07 · Morph
 * ---------------------------------------------------------------------- */
interface ExpandingActionButtonProps {
  active: boolean;
  baseLabel: string;
  activeLabel: string;
  extraLabel: string;
  onClick: () => void;
  className?: string;
}

export function ExpandingActionButton({
  active,
  baseLabel,
  activeLabel,
  extraLabel,
  onClick,
  className = '',
}: ExpandingActionButtonProps) {
  const [hovered, setHovered] = useState(false);
  const btnWrapRef = useRef<HTMLSpanElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const expanded = hovered || active;

  const triggerExpand = (nextHover: boolean) => {
    if (btnWrapRef.current && !isReducedMotion()) {
      flipStateRef.current = Flip.getState(btnWrapRef.current);
    }
    setHovered(nextHover);
  };

  useLayoutEffect(() => {
    if (!flipStateRef.current) return;
    const state = flipStateRef.current;
    flipStateRef.current = null;
    Flip.from(state, { duration: 0.24, ease: 'power3.out', overwrite: 'auto' });
  }, [expanded, active]);

  return (
    <span
      ref={btnWrapRef}
      onPointerEnter={() => triggerExpand(true)}
      onPointerLeave={() => triggerExpand(false)}
      className="inline-block"
    >
      <MagneticPressButton
        magnetic={false}
        onClick={() => {
          if (btnWrapRef.current && !isReducedMotion()) {
            flipStateRef.current = Flip.getState(btnWrapRef.current);
          }
          onClick();
        }}
        data-active={active ? 'true' : 'false'}
        className={`expand-btn inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border px-3.5 text-sm font-medium transition-colors duration-200 sm:min-h-10 sm:w-auto ${
          active
            ? 'border-accent bg-accent text-accent-ink'
            : 'border-rule bg-paper text-ink-2 hover:border-accent hover:text-ink'
        } ${className}`}
      >
        <MorphSaveCheckIcon saved={active} />
        <span className="ml-1.5">{active ? activeLabel : baseLabel}</span>
        {expanded && (
          <span className="expand-btn-extra ml-1.5">{extraLabel}</span>
        )}
      </MagneticPressButton>
    </span>
  );
}

/* -------------------------------------------------------------------------
 * 09 · Direction-Aware Slide Panel + 12 · Interruptible
 * ---------------------------------------------------------------------- */
interface DirectionalSlidePanelProps {
  panelKey: string;
  direction: number;
  children: ReactNode;
  className?: string;
  role?: string;
  ariaLabel?: string;
}

export function DirectionalSlidePanel({
  panelKey,
  direction,
  children,
  className = '',
  role,
  ariaLabel,
}: DirectionalSlidePanelProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const firstMount = useRef(true);

  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (firstMount.current) {
      firstMount.current = false;
      return;
    }
    if (isReducedMotion()) return;

    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { x: direction >= 0 ? 28 : -28, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.36, ease: 'power3.out', overwrite: 'auto', clearProps: 'transform' },
    );
  }, [panelKey, direction]);

  return (
    <div ref={panelRef} role={role} aria-label={ariaLabel} className={className}>
      {children}
    </div>
  );
}
