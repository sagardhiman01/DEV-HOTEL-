import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Triggers tasteful entrance and scroll-based GSAP choreography on route changes
 * while respecting prefers-reduced-motion and keeping content visible by default.
 */
export function usePageAnimations(routeKey: string) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroEls = gsap.utils.toArray<HTMLElement>('.hero-stagger');
      if (heroEls.length > 0) {
        gsap.from(heroEls, {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.reveal-stagger-group').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('.reveal-stagger-item');
        if (items.length === 0) return;
        gsap.from(items, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 92%',
            once: true,
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, [routeKey]);
}
