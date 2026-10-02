import { Fragment, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../../lib/motion';

/**
 * Splits text into masked words that slide up when scrolled into view.
 * Pass a string; use "\n" for a hard line break.
 */
export default function RevealText({
  as: Tag = 'h2',
  children,
  className = '',
  delay = 0,
  stagger = 0.06,
  start = 'top 88%',
  ...rest
}) {
  const ref = useRef(null);
  const text = String(children);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const words = ref.current.querySelectorAll('.rt-inner');
    gsap.fromTo(
      words,
      { yPercent: 115, rotate: 4 },
      {
        yPercent: 0,
        rotate: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger,
        delay,
        scrollTrigger: { trigger: ref.current, start, once: true },
      },
    );
  }, { scope: ref });

  const lines = text.split('\n');

  return (
    <Tag ref={ref} className={`reveal-text ${className}`} aria-label={text.replace(/\n/g, ' ')} {...rest}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true">
          {line.split(' ').map((word, wi, words) => (
            <Fragment key={wi}>
              <span className="rt-word">
                <span className="rt-inner">{word}</span>
              </span>
              {/* the space must live outside the inline-block mask or it collapses */}
              {wi < words.length - 1 && ' '}
            </Fragment>
          ))}
          {li < lines.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  );
}
