import { animate, createScope, cubicBezier, stagger, type Scope } from 'animejs';
import { useEffect, type RefObject } from 'react';

export const EASE_EDITORIAL = cubicBezier(0.22, 1, 0.36, 1);
export const EASE_SURFACE = cubicBezier(0.16, 1, 0.3, 1);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function createReducedMotionAwareScope(
  rootRef: RefObject<HTMLElement | null>,
): Scope | null {
  if (prefersReducedMotion() || !rootRef.current) {
    return null;
  }
  return createScope({
    root: rootRef,
    mediaQueries: {
      reducedMotion: '(prefers-reduced-motion: reduce)',
    },
  });
}

/**
 * Runs staggered entrance animations for hero elements scoped to a container ref
 * and cleans up cleanly on unmount.
 */
export function useHeroEntrance(
  rootRef: RefObject<HTMLElement | null>,
  selector = '.hero-stagger',
) {
  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const scope = createScope({ root: rootRef });
    scope.add(() => {
      const targets = rootRef.current?.querySelectorAll(selector);
      if (!targets || targets.length === 0) return;
      animate(targets, {
        translateY: [18, 0],
        opacity: [0, 1],
        duration: 650,
        delay: stagger(80, { start: 80 }),
        ease: EASE_SURFACE,
      });
    });

    return () => {
      scope.revert();
    };
  }, [rootRef, selector]);
}

/**
 * Observes elements inside rootRef and triggers a clean Anime.js reveal once visible.
 */
export function useScrollReveal(
  rootRef: RefObject<HTMLElement | null>,
  selector = '.reveal-item',
  threshold = 0.14,
) {
  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>(selector),
    );
    if (elements.length === 0) return;

    const scope = createScope({ root: rootRef });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          scope.add(() => {
            animate(target, {
              translateY: [20, 0],
              opacity: [0, 1],
              duration: 540,
              ease: EASE_EDITORIAL,
            });
          });
          observer.unobserve(target);
        });
      },
      { threshold },
    );

    elements.forEach((el) => {
      el.style.opacity = '0';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      scope.revert();
    };
  }, [rootRef, selector, threshold]);
}

export { animate, stagger };
