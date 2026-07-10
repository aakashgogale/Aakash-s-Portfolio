import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function useLenis() {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      lerp: 0.07, // Use linear interpolation for that premium inertia feel
      wheelMultiplier: 1.1, // Slightly faster wheel scroll
      smoothWheel: true,
      smoothTouch: false, // Touch scrolling is usually best left native, but can be enabled if desired
      syncTouch: true,
    });

    // Update ScrollTrigger on scroll
    lenis.on('scroll', ScrollTrigger.update);

    // Sync Lenis with GSAP ticker
    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);

    // Disable lag smoothing for GSAP ScrollTrigger to sync with smooth scrolling
    gsap.ticker.lagSmoothing(0);

    // Store in window for navigation scrolling
    window.lenis = lenis;

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tick);
      window.lenis = null;
    };
  }, []);
}
