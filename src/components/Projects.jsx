import { useCallback, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion';
import { featuredProjects } from '../data/portfolio';
import RevealText from './ui/RevealText';
import Magnetic from './ui/Magnetic';
import { ArrowIcon, ExternalIcon, GithubIcon } from './ui/Icons';
import ProjectVisual from './projects/ProjectVisual';
import ProjectCaseStudy from './projects/ProjectCaseStudy';
import MoreProjects from './projects/MoreProjects';
import '../styles/Projects.css';

const STACK_QUERY = '(min-width: 900px) and (min-height: 620px)';
const pinTop = (i) => Math.round(window.innerHeight * 0.1) + i * 18;
const pad = (n) => String(n).padStart(2, '0');

export default function Projects() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(-1);
  const total = featuredProjects.length;

  const open = useCallback((i) => setOpenIndex(i), []);
  const close = useCallback(() => setOpenIndex(-1), []);
  const next = useCallback(() => setOpenIndex((i) => (i + 1) % total), [total]);

  useGSAP(() => {
    const reduced = prefersReducedMotion();
    const wraps = gsap.utils.toArray('.work-card-wrap');
    const mm = gsap.matchMedia();

    // Card copy rises in as each card arrives (all sizes)
    if (!reduced) {
      wraps.forEach((wrap) => {
        gsap.from(wrap.querySelectorAll('.wc-reveal'), {
          y: 36,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.07,
          scrollTrigger: { trigger: wrap, start: 'top 70%', once: true },
        });
      });
    }

    // Desktop: pinned stack — each card pins, then recedes as the next slides over it
    mm.add(STACK_QUERY, () => {
      if (reduced) return;

      wraps.forEach((wrap, i) => {
        ScrollTrigger.create({
          trigger: wrap,
          start: () => `top ${pinTop(i)}px`,
          endTrigger: '.work-stack',
          end: 'bottom bottom',
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        // Depth parallax inside the visual while the card travels up
        wrap.querySelectorAll('.pv-layer').forEach((layer) => {
          const depth = parseFloat(layer.dataset.depth) || 1;
          gsap.fromTo(layer, { y: 70 * depth }, {
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: () => `top ${pinTop(i)}px`, scrub: true, invalidateOnRefresh: true },
          });
        });

        const nextWrap = wraps[i + 1];
        if (!nextWrap) return;
        const recede = {
          trigger: nextWrap,
          start: 'top bottom',
          end: () => `top ${pinTop(i + 1)}px`,
          scrub: true,
          invalidateOnRefresh: true,
        };
        gsap.to(wrap.querySelector('.work-card'), { scale: 0.9, ease: 'none', scrollTrigger: recede });
        gsap.to(wrap.querySelector('.work-card-shade'), { opacity: 0.65, ease: 'none', scrollTrigger: { ...recede } });
      });
    });

    // Smaller screens: the visual settles into place as it scrolls in.
    // Transform-only so the compositor does the work (clip-path would repaint every frame).
    mm.add(`not all and ${STACK_QUERY}`, () => {
      if (reduced) return;
      wraps.forEach((wrap) => {
        const visual = wrap.querySelector('.work-card-visual');
        gsap.fromTo(
          visual.querySelector('.pv'),
          { scale: 1.12, yPercent: 6 },
          {
            scale: 1,
            yPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'top 35%', scrub: true },
          },
        );
      });
    });
  }, { scope: sectionRef });

  const active = openIndex >= 0 ? featuredProjects[openIndex] : null;

  return (
    <section ref={sectionRef} id="work" className="projects-section">
      <div className="projects-container">
        <header className="projects-header">
          <div>
            <span className="eyebrow">Selected work</span>
            <RevealText className="projects-heading">{'Featured\nProjects'}</RevealText>
          </div>
          <div className="projects-header-side">
            <span className="projects-count">({pad(total)})</span>
            <p>
              Real products, live in production — from real-time delivery platforms to developer tools.
              Open any card for the full case study.
            </p>
          </div>
        </header>

        <div className="work-stack">
          {featuredProjects.map((p, i) => (
            <div className="work-card-wrap" key={p.slug} style={{ zIndex: i + 1 }}>
              <article className="work-card" style={{ '--card-accent': p.theme.accent }} aria-labelledby={`wc-${p.slug}`}>
                <div className="work-card-shade" aria-hidden="true" />

                <div className="work-card-info">
                  <div className="wc-top wc-reveal">
                    <span className="wc-index">{pad(i + 1)}<span>/{pad(total)}</span></span>
                    <span className="wc-meta">{p.type}</span>
                    <span className="wc-meta">{p.year}</span>
                  </div>

                  <div className="wc-main">
                    <h3 id={`wc-${p.slug}`} className="wc-name wc-reveal">{p.name}</h3>
                    <p className="wc-tagline wc-reveal">{p.tagline}</p>
                    <p className="wc-summary wc-reveal">{p.summary}</p>
                  </div>

                  <div className="wc-bottom wc-reveal">
                    <ul className="wc-stack" aria-label="Tech stack">
                      {p.stack.slice(0, 5).map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                      {p.stack.length > 5 && <li className="wc-stack-more">+{p.stack.length - 5}</li>}
                    </ul>

                    <div className="wc-actions">
                      <Magnetic strength={0.25}>
                        <button type="button" className="pill-btn pill-btn--light" onClick={() => open(i)}>
                          View case study
                          <span className="pill-btn-arrow"><ArrowIcon /></span>
                        </button>
                      </Magnetic>
                      {p.live && (
                        <a className="wc-link" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} live site`}>
                          Live <ExternalIcon className="wc-link-icon" />
                        </a>
                      )}
                      {p.code && (
                        <a className="wc-link wc-link--icon" href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} source code on GitHub`}>
                          <GithubIcon className="wc-gh" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="work-card-visual" data-cursor="View case" onClick={() => open(i)}>
                  <ProjectVisual project={p} />
                </div>
              </article>
            </div>
          ))}
        </div>

        <MoreProjects />
      </div>

      <ProjectCaseStudy
        project={active}
        index={openIndex}
        total={total}
        nextName={featuredProjects[(openIndex + 1) % total].name}
        onClose={close}
        onNext={next}
      />
    </section>
  );
}
