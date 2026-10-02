import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import '../styles/Marquee.css';

const fullText =
  'From idea to launch. Clean, scalable digital products built to move fast, stay simple, and perform in real-world use, driven by clarity, structured systems, and intentional design.';

export default function Marquee() {
  const marqueeRef = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const words = gsap.utils.toArray('.reveal-word');

    const mm = gsap.matchMedia();

    // Desktop/tablet: pin the sentence and fill it in while scrolling
    mm.add('(min-width: 769px)', () => {
      gsap.timeline({
        scrollTrigger: {
          trigger: marqueeRef.current,
          start: 'top 10%',
          end: '+=110%',
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      }).fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none' });
    });

    // Phones: no pin (it leaves dead space) — the sentence fills as it scrolls past
    mm.add('(max-width: 768px)', () => {
      gsap.timeline({
        scrollTrigger: {
          trigger: marqueeRef.current,
          start: 'top 75%',
          end: 'bottom 45%',
          scrub: 0.5,
        },
      }).fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none' });
    });
  }, { scope: marqueeRef });

  return (
    <section ref={marqueeRef} id="marquee" className="marquee-section">
      <div className="marquee-container">
        <span className="eyebrow marquee-eyebrow">What I do</span>
        <h2 className="marquee-text" aria-label={fullText}>
          {fullText.split(' ').map((word, index) => (
            <span key={index} className="reveal-word" aria-hidden="true">
              {word}{' '}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
