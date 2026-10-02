import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Ignore mobile address-bar resizes so pinned sections don't jump mid-scroll.
ScrollTrigger.config({ ignoreMobileResize: true });

export const EASE_OUT = [0.16, 1, 0.3, 1];

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Smooth-scroll to a selector or element, using Lenis when available. */
export function scrollToTarget(target, { offset = 0, duration = 1.4 } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (window.lenis) {
    window.lenis.scrollTo(el, { offset, duration });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

/* Intro gate: the preloader calls markIntroDone() as its curtain lifts,
   and entrance animations subscribe with onIntroDone(). */
let introDone = false;
const introListeners = new Set();

export function markIntroDone() {
  if (introDone) return;
  introDone = true;
  introListeners.forEach((fn) => fn());
  introListeners.clear();
}

export function onIntroDone(fn) {
  if (introDone) {
    fn();
    return () => {};
  }
  introListeners.add(fn);
  return () => introListeners.delete(fn);
}

export { gsap, ScrollTrigger };
