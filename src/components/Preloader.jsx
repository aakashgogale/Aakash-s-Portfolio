import { useEffect, useRef, useState } from 'react';
import { gsap, markIntroDone, prefersReducedMotion } from '../lib/motion';
import { profile } from '../data/portfolio';
import '../styles/Preloader.css';

const GREETINGS = ['Hello', 'नमस्ते', 'Hola', 'Bonjour', 'Ciao', 'Olá', 'Hallo'];
const CRITICAL_IMAGES = ['/img/portrait-mono.webp', '/img/portrait-red.webp'];
const SEEN_KEY = 'pl-seen';

const curve = (h) => `M0,0 L100,0 Q50,${h} 0,0 Z`;

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
    if (img.decode) img.decode().then(resolve, resolve);
  });
}

function readSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export default function Preloader() {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());
  const rootRef = useRef(null);
  const countRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      document.documentElement.classList.remove('is-loading');
      markIntroDone();
      return undefined;
    }

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.documentElement.classList.add('is-loading');

    let cancelled = false;
    const repeatVisit = readSeen();
    const minTime = repeatVisit ? 0.7 : 1.9;

    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      const render = () => {
        if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
      };

      const words = gsap.utils.toArray('.pl-word');
      const intro = gsap.timeline();
      intro.from('.pl-meta', { opacity: 0, y: 12, duration: 0.5, ease: 'power2.out', stagger: 0.05 }, 0);
      intro.to(counter, { v: 92, duration: minTime, ease: 'power2.inOut', onUpdate: render }, 0);
      intro.to('.pl-bar-fill', { scaleX: 0.92, duration: minTime, ease: 'power2.inOut' }, 0);

      // Cycle the greetings across the intro duration
      const shown = repeatVisit ? words.slice(0, 2) : words;
      const step = minTime / shown.length;
      shown.forEach((w, i) => {
        intro.set(w, { autoAlpha: 1 }, i * step);
        if (i > 0) intro.set(shown[i - 1], { autoAlpha: 0 }, i * step);
      });

      const assetsReady = Promise.race([
        Promise.all([document.fonts?.ready, ...CRITICAL_IMAGES.map(loadImage)]),
        new Promise((r) => setTimeout(r, 4500)), // never hold the page hostage
      ]);

      Promise.all([assetsReady, intro.then()]).then(() => {
        if (cancelled) return;
        const out = gsap.timeline({
          onComplete: () => {
            if (!cancelled) setVisible(false);
          },
        });
        out.to(counter, { v: 100, duration: 0.35, ease: 'power1.out', onUpdate: render });
        out.to('.pl-bar-fill', { scaleX: 1, duration: 0.35, ease: 'power1.out' }, '<');
        out.to('.pl-content > *', { yPercent: -60, opacity: 0, duration: 0.55, ease: 'power3.in', stagger: 0.04 }, '+=0.1');
        out.add(() => {
          document.documentElement.classList.remove('is-loading');
          markIntroDone();
          window.lenis?.start();
        }, '-=0.1');
        out.to(rootRef.current, { yPercent: -100, duration: 1.05, ease: 'expo.inOut' }, '<');
        out.to(pathRef.current, { attr: { d: curve(100) }, duration: 0.5, ease: 'power2.in' }, '<');
        out.to(pathRef.current, { attr: { d: curve(0) }, duration: 0.55, ease: 'power2.out' }, '>');
        try {
          sessionStorage.setItem(SEEN_KEY, '1');
        } catch {
          /* storage unavailable — not critical */
        }
      });
    }, rootRef);

    // Lenis may initialise after us; stop it on the next frame too.
    const raf = requestAnimationFrame(() => window.lenis?.stop());
    window.lenis?.stop();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="preloader" role="status" aria-label="Loading portfolio">
      <div className="pl-content">
        <div className="pl-top">
          <span className="pl-meta">{profile.name}</span>
          <span className="pl-meta">Portfolio ©{new Date().getFullYear()}</span>
        </div>

        <div className="pl-greeting" aria-hidden="true">
          {GREETINGS.map((g) => (
            <span className="pl-word" key={g}>
              <span className="pl-dot" />
              {g}
            </span>
          ))}
        </div>

        <div className="pl-bottom">
          <span className="pl-meta pl-role">{profile.role}<br />{profile.location}</span>
          <span className="pl-count" ref={countRef}>000</span>
        </div>
        <div className="pl-bar"><span className="pl-bar-fill" /></div>
      </div>

      <svg className="pl-curve" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path ref={pathRef} d={curve(0)} />
      </svg>
    </div>
  );
}
