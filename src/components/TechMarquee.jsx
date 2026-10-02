import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion';
import { stack } from '../data/portfolio';
import '../styles/TechMarquee.css';

const KEYWORDS = [
  'Real-time systems', 'API design', 'Motion design', 'Payments', 'Dashboards',
  'Mobile-first', 'Performance', 'Clean architecture',
];

function Row({ items, variant }) {
  // Two copies so the track can wrap seamlessly at -50%
  const doubled = [...items, ...items];
  return (
    <div className={`tm-row tm-row--${variant}`}>
      <div className="tm-track">
        {doubled.map((item, i) => (
          <span className="tm-item" key={i} aria-hidden={i >= items.length ? 'true' : undefined}>
            {item}
            <span className="tm-sep" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  const ref = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    const tracks = gsap.utils.toArray('.tm-track');
    const setters = tracks.map((t) => gsap.quickSetter(t, 'xPercent'));
    const skewTo = gsap.quickTo('.tm-row', 'skewX', { duration: 0.5, ease: 'power3.out' });
    const wrap = gsap.utils.wrap(-50, 0);
    const BASE = 1.6; // % of track width per second

    let pos = 0;
    let boost = 0;
    let dir = 1;

    const tick = (_time, deltaTime) => {
      boost *= 0.92;
      pos += (deltaTime / 1000) * BASE * (1 + boost) * dir;
      setters[0](wrap(-pos));
      if (setters[1]) setters[1](wrap(pos - 50));
    };

    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        if (self.isActive) gsap.ticker.add(tick);
        else gsap.ticker.remove(tick);
      },
      onUpdate: (self) => {
        const v = self.getVelocity();
        dir = self.direction;
        boost = Math.min(Math.abs(v) / 250, 10);
        skewTo(gsap.utils.clamp(-7, 7, v / -400));
      },
      onLeave: () => skewTo(0),
      onLeaveBack: () => skewTo(0),
    });

    // Ease skew back when scrolling stops
    const settle = () => skewTo(0);
    ScrollTrigger.addEventListener('scrollEnd', settle);

    return () => {
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener('scrollEnd', settle);
    };
  }, { scope: ref });

  return (
    <section ref={ref} className="tech-marquee" aria-label="Tech stack">
      <p className="sr-only">Tech stack: {stack.join(', ')}.</p>
      <div className="tm-rows">
        <Row items={stack} variant="solid" />
        <Row items={KEYWORDS} variant="outline" />
      </div>
    </section>
  );
}
