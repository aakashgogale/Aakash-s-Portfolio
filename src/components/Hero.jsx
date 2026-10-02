import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, hasFinePointer, onIntroDone, prefersReducedMotion } from '../lib/motion';
import { profile } from '../data/portfolio';
import '../styles/Hero.css';

function SplitLine({ text, className }) {
  return (
    <div className="title-line-mask">
      <span className={className} aria-hidden="true">
        {[...text].map((char, i) => (
          <span className="hero-char" key={i}>{char}</span>
        ))}
      </span>
    </div>
  );
}

export default function Hero({ animatedByGSAP = false }) {
  const heroRef = useRef(null);

  useGSAP(() => {
    const reduced = prefersReducedMotion();
    const mm = gsap.matchMedia();

    mm.add({ isMobile: '(max-width: 768px)' }, (context) => {
      const { isMobile } = context.conditions;

      // 1. Entrance — built paused, played when the preloader curtain lifts
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
      tl.from('.hero-char', { yPercent: 115, rotate: 6, duration: 1.3, stagger: 0.035 }, 0.1)
        .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 1 }, 0.3)
        .fromTo(
          '.hero-portrait-wrapper',
          { clipPath: 'inset(100% 0% 0% 0% round 16px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' },
          0.2,
        )
        .from('.hero-portrait-wrapper .hero-portrait', { scale: 1.35, duration: 1.8 }, 0.2)
        .from('.hero-bottom-left span', { yPercent: 100, opacity: 0, duration: 1 }, 0.6)
        .from('.hero-bottom-right span', { yPercent: 100, opacity: 0, duration: 1 }, 0.7)
        .from('.sparkle-left .shape-anim-wrapper, .sparkle-right .shape-anim-wrapper', {
          scale: 0, rotate: -90, opacity: 0, duration: 1.2, ease: 'back.out(1.6)', stagger: 0.1,
        }, 0.6);

      if (reduced) tl.progress(1);
      const offIntro = onIntroDone(() => tl.play());

      // 2. Slow floating loops — paused whenever the hero is off-screen
      const loops = reduced ? [] : [
        gsap.to('.sparkle-left .shape-anim-wrapper', {
          y: isMobile ? 5 : 10, rotation: 360, duration: 12, repeat: -1, yoyo: true, ease: 'sine.inOut',
        }),
        gsap.to('.sparkle-right .shape-anim-wrapper', {
          y: isMobile ? -5 : -10, rotation: -360, duration: 15, repeat: -1, yoyo: true, ease: 'sine.inOut',
        }),
      ];
      gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => loops.forEach((l) => l.paused(!self.isActive)),
        },
      });

      // 3. Below desktop the pinned morph is off: flip the portrait as the hero scrolls away
      if (!animatedByGSAP && !reduced) {
        gsap.to('.hero-portrait-wrapper', {
          rotationY: 180,
          scale: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      return () => offIntro();
    });
  }, { scope: heroRef, dependencies: [animatedByGSAP], revertOnUpdate: true });

  // 4. Cursor parallax for the floating shapes (mouse/trackpad only)
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return undefined;
    const root = heroRef.current;
    const left = root.querySelector('.sparkle-left');
    const right = root.querySelector('.sparkle-right');
    const lx = gsap.quickTo(left, 'x', { duration: 1.2, ease: 'power2.out' });
    const ly = gsap.quickTo(left, 'y', { duration: 1.2, ease: 'power2.out' });
    const rx = gsap.quickTo(right, 'x', { duration: 1.4, ease: 'power2.out' });
    const ry = gsap.quickTo(right, 'y', { duration: 1.4, ease: 'power2.out' });

    const onMove = (e) => {
      const x = -(e.clientX - window.innerWidth / 2) * 0.04;
      const y = -(e.clientY - window.innerHeight / 2) * 0.04;
      lx(x);
      ly(y);
      rx(x * 1.3);
      ry(y * 1.3);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <section ref={heroRef} id="hero" className="hero-section">
      <div className="hero-title-container">
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-dot" aria-hidden="true" />
          <span>
            <span className="hero-eyebrow-name">{profile.name} — </span>
            {profile.role}, {profile.location}
          </span>
        </p>

        <div className="sparkle-left shape-parallax-wrapper" aria-hidden="true">
          <div className="shape-anim-wrapper">
            <svg viewBox="0 0 100 100" className="glossy-svg">
              <defs>
                <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e1e1e" />
                  <stop offset="100%" stopColor="#080808" />
                </linearGradient>
                <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff6a3d" />
                  <stop offset="100%" stopColor="#E3261B" />
                </linearGradient>
              </defs>
              <path
                d="M50,5 C50,35 65,50 95,50 C65,50 50,65 50,95 C50,65 35,50 5,50 C35,50 50,35 50,5 Z"
                fill="url(#glassGrad)"
                stroke="url(#rimGrad)"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>

        <h1 className="hero-headline" aria-label="Software Developer">
          <SplitLine text="SOFTWARE" className="hero-title-line-1" />
          <SplitLine text="DEVELOPER" className="hero-title-line-2" />
        </h1>

        <div className="sparkle-right shape-parallax-wrapper" aria-hidden="true">
          <div className="shape-anim-wrapper">
            <svg viewBox="0 0 100 100" className="glossy-svg">
              <defs>
                <linearGradient id="glassGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#252525" />
                  <stop offset="100%" stopColor="#0a0a0a" />
                </linearGradient>
                <linearGradient id="rimGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E3261B" />
                  <stop offset="100%" stopColor="#ffb199" />
                </linearGradient>
              </defs>
              <path
                d="M65,5 L25,55 L50,55 L35,95 L75,45 L50,45 Z"
                fill="url(#glassGrad2)"
                stroke="url(#rimGrad2)"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="hero-bottom-row">
        <div className="hero-bottom-left"><span>©2026</span></div>

        <div className="hero-portrait-placeholder">
          <div className="hero-portrait-wrapper">
            <div className="portrait-face front-face">
              <img
                src="/img/portrait-mono.webp"
                alt={`${profile.name}, portrait`}
                className="hero-portrait"
                width="820"
                height="939"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="portrait-face back-face">
              <img
                src="/img/portrait-red.webp"
                alt=""
                className="hero-portrait"
                width="820"
                height="1093"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <div className="hero-bottom-right"><span>/CREATING SINCE 2020</span></div>
      </div>
    </section>
  );
}
