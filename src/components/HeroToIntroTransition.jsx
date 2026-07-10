import { useRef, useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './Hero';
import Bio from './Bio';
import '../styles/HeroToIntroTransition.css';

gsap.registerPlugin(ScrollTrigger);

export default function HeroToIntroTransition() {
  const containerRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 1024;
    }
    return false;
  });

  // 1. Preload images on mount to prevent layout flash/flicker + force refresh once layout settles
  useEffect(() => {
    const imgA = new Image();
    imgA.src = '/img/imgone.png';
    const imgB = new Image();
    imgB.src = '/img/imgtwo.png';

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  // 2. State & debounced ScrollTrigger refresh on window resize
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
      ScrollTrigger.refresh();
    };

    let timeoutId;
    const debouncedResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleResize, 150);
    };

    window.addEventListener('resize', debouncedResize);
    return () => {
      window.removeEventListener('resize', debouncedResize);
      clearTimeout(timeoutId);
    };
  }, []);

  // 3. GSAP ScrollTrigger Setup
  useGSAP(() => {
    if (!isDesktop) return;

    const mm = gsap.matchMedia();

    // Only run the pinned 3D flip transition on desktop (min-width: 1024px)
    mm.add('(min-width: 1024px)', () => {
      const portraitWrapper = containerRef.current?.querySelector('.hero-portrait-wrapper');
      const heroPlaceholder = containerRef.current?.querySelector('.hero-portrait-placeholder');
      const bioPlaceholder = containerRef.current?.querySelector('.bio-duotone-placeholder');

      if (!portraitWrapper || !heroPlaceholder || !bioPlaceholder) return;

      // Function to calculate exact relative deltas between placeholders with safe layout fallbacks
      const getMorphParams = () => {
        const heroRect = heroPlaceholder.getBoundingClientRect();
        const bioRect = bioPlaceholder.getBoundingClientRect();

        const initialWidth = heroRect.width || 220;
        const initialHeight = heroRect.height || 275;
        const finalWidth = bioRect.width || 340;
        const finalHeight = bioRect.height || 425;

        // Calculate deltas based on center points to align perfectly when scaled around element center (50% 50%)
        const heroCenterX = heroRect.left + initialWidth / 2;
        const heroCenterY = heroRect.top + initialHeight / 2;
        const bioCenterX = bioRect.left + finalWidth / 2;
        const bioCenterY = bioRect.top + finalHeight / 2;

        return {
          x: bioCenterX - heroCenterX || 0,
          y: bioCenterY - heroCenterY || 0,
          scaleX: finalWidth / initialWidth || 1.5,
          scaleY: finalHeight / initialHeight || 1.5,
        };
      };

      // Create scroll-pinned timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=160%', // Deliberate slow transition feel
          scrub: 1, // Smooth scrub tracking
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true, // Recalculates deltas on screen resize/refresh
        },
      });

      // A1. First scroll phase: image moves down straight/flat slightly (no rotation/scale)
      tl.to(portraitWrapper, {
        y: () => getMorphParams().y * 0.25,
        ease: 'power1.out',
        duration: 0.3,
      }, 0);

      // A2. Second scroll phase: image flips 3D, scales up, and completes translation
      tl.to(portraitWrapper, {
        x: () => getMorphParams().x,
        y: () => getMorphParams().y,
        scaleX: () => getMorphParams().scaleX,
        scaleY: () => getMorphParams().scaleY,
        rotationY: 180,
        borderRadius: '24px',
        boxShadow: '0 24px 50px rgba(255, 51, 0, 0.15)',
        ease: 'power1.inOut',
        duration: 0.7,
      }, 0.3);

      // B. Fade out Hero background headings, footer row, and floating decorations gradually
      tl.to('.hero-headline', {
        y: -100,
        opacity: 0,
        ease: 'power1.inOut',
        duration: 0.75, // Fades out slowly over 75% of the scroll
      }, 0);

      tl.to('.hero-bottom-left, .hero-bottom-right', {
        y: -40,
        opacity: 0,
        ease: 'power1.inOut',
        duration: 0.55,
      }, 0.15); // Starts slightly later, finishes by 70% scroll

      tl.to('.sparkle-left, .sparkle-right', {
        scale: 0.3,
        opacity: 0,
        ease: 'power1.inOut',
        duration: 0.55,
      }, 0.1); // Starts slightly later, finishes by 65% scroll

      // C. Fade and slide in the Bio overlay wrapper
      tl.to('.pinned-section-bio', {
        opacity: 1,
        ease: 'none',
        duration: 0.5,
      }, 0.3);

      // D. Staggered fade & slide in for the Bio content columns as the flip card completes
      tl.fromTo('.bio-col-left',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, ease: 'power2.out', duration: 0.4 },
        0.65 // Triggers after rotation is underway
      );

      tl.fromTo('.bio-col-right',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, ease: 'power2.out', duration: 0.4 },
        0.72 // Staggered slightly
      );

      // E. Swap pointer events dynamically to make the Bio layout interactive at the end of scroll
      tl.set('.pinned-section-hero', { pointerEvents: 'none' }, 0.95);
      tl.set('.pinned-section-bio', { pointerEvents: 'auto' }, 0.95);
    });

    // Cleanup matches automatically on component destroy
    return () => {
      mm.revert();
    };
  }, { dependencies: [isDesktop], scope: containerRef });

  return (
    <div ref={containerRef} className="pinned-transition-container">
      {/* Hero section layer (Desktop: absolute on top; Mobile: relative sequential) */}
      <div className="pinned-section-hero">
        <Hero animatedByGSAP={isDesktop} />
      </div>

      {/* Bio section layer (Desktop: absolute beneath; Mobile: relative sequential) */}
      <div className="pinned-section-bio">
        <Bio animatedByGSAP={isDesktop} />
      </div>
    </div>
  );
}
