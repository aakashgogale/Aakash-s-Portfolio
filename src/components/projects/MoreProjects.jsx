import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, hasFinePointer, prefersReducedMotion } from '../../lib/motion';
import { moreProjects, profile } from '../../data/portfolio';
import { ArrowIcon, ExternalIcon } from '../ui/Icons';

export default function MoreProjects() {
  const rootRef = useRef(null);
  const previewRef = useRef(null);
  const [active, setActive] = useState(-1);

  // Cursor-following preview reel (mouse/trackpad only)
  useEffect(() => {
    const preview = previewRef.current;
    if (!preview || !hasFinePointer()) return undefined;
    gsap.set(preview, { xPercent: -50, yPercent: -50, scale: 0 });
    const xTo = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3.out' });
    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview || !hasFinePointer()) return;
    gsap.to(preview, {
      scale: active >= 0 ? 1 : 0,
      duration: active >= 0 ? 0.5 : 0.35,
      ease: active >= 0 ? 'back.out(1.5)' : 'power2.out',
      overwrite: 'auto',
    });
    if (active >= 0) {
      gsap.to(preview.querySelector('.mp-reel'), {
        yPercent: -100 * active,
        duration: 0.7,
        ease: 'expo.out',
        overwrite: 'auto',
      });
    }
  }, [active]);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from('.mp-row', {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: '.mp-list', start: 'top 85%', once: true },
    });
  }, { scope: rootRef });

  return (
    <div ref={rootRef} className="more-projects" onPointerLeave={() => setActive(-1)}>
      <div className="mp-header">
        <h3 className="mp-heading">More projects</h3>
        <a className="mp-all" href={profile.github} target="_blank" rel="noopener noreferrer">
          All repositories <ExternalIcon className="mp-ext" />
        </a>
      </div>

      <ul className="mp-list">
        {moreProjects.map((p, i) => {
          const href = p.live || p.code;
          return (
            <li className="mp-row" key={p.name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mp-link"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(-1)}
              >
                <span className="mp-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="mp-name">{p.name}</span>
                <span className="mp-desc">{p.description}</span>
                <span className="mp-stack">{p.stack.join(' · ')}</span>
                <span className="mp-kind">{p.live ? 'Live' : 'Code'}</span>
                <span className="mp-arrow" aria-hidden="true"><ArrowIcon /></span>
              </a>
            </li>
          );
        })}
      </ul>

      <div ref={previewRef} className="mp-preview" aria-hidden="true">
        <div className="mp-reel">
          {moreProjects.map((p) => (
            <div className="mp-slide" key={p.name} style={{ background: p.color }}>
              {p.image ? (
                <img src={p.image} alt="" loading="lazy" decoding="async" width="1280" height="800" />
              ) : (
                <span className="mp-slide-name">{p.name}</span>
              )}
              <span className="mp-slide-tag">{p.live ? 'Open live site ↗' : 'View code ↗'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
