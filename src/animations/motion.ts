import { createScope, type Scope } from 'animejs';
import type { RefObject } from 'react';

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Creates an Anime.js v5 Scope tied to a React container ref for clean unmount cleanup.
 * Returns null when prefers-reduced-motion is enabled so essential content stays visible.
 */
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
