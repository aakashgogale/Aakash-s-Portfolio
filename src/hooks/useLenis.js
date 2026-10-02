import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion';

export default function useLenis() {
  useEffect(() => {
    // Respect users who ask for less motion: keep native scrolling.
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({
      lerp: 0.085, // inertia without feeling floaty
      wheelMultiplier: 1,
      smoothWheel: true,
      // Touch devices keep native momentum scrolling — smoother and cheaper on mobile.
      syncTouch: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker so scroll and animations share one frame loop.
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    window.lenis = lenis;

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.lenis = null;
    };
  }, []);
}
