import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion';
import { experience, stats } from '../data/portfolio';
import RevealText from './ui/RevealText';
import '../styles/Experience.css';

export default function Experience() {
  const ref = useRef(null);

  useGSAP(() => {
    const reduced = prefersReducedMotion();

    // Timeline rail fills as you scroll through it
    if (!reduced) {
      gsap.fromTo('.exp-line-fill', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.exp-timeline', start: 'top 65%', end: 'bottom 65%', scrub: 0.4 },
      });

      gsap.utils.toArray('.exp-item').forEach((item) => {
        gsap.from(item.querySelectorAll('.exp-reveal'), {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.06,
          scrollTrigger: { trigger: item, start: 'top 82%', once: true },
        });
      });
    }

    gsap.utils.toArray('.exp-item').forEach((item) => {
      ScrollTrigger.create({ trigger: item, start: 'top 65%', toggleClass: 'is-active' });
    });

    // Count-up stats
    gsap.utils.toArray('.exp-stat-value[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      if (reduced) return;
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 1.8,
        ease: 'power3.out',
        onUpdate: () => { el.textContent = Math.round(obj.v); },
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="experience" className="exp-section">
      <div className="exp-inner">
        <div className="exp-left">
          <span className="eyebrow exp-eyebrow">Experience</span>
          <RevealText className="exp-heading">{"Where I've\nbeen building"}</RevealText>
          <p className="exp-intro">
            Product work at a company, independent products shipped to production, and a computer-science
            foundation underneath it all.
          </p>

          <dl className="exp-stats">
            {stats.map((s) => (
              <div className="exp-stat" key={s.label}>
                <dt className="exp-stat-label">{s.label}</dt>
                <dd className="exp-stat-number">
                  <span className="exp-stat-value" data-count={s.plain ? undefined : s.value}>{s.value}</span>
                  {s.suffix && <span className="exp-stat-suffix">{s.suffix}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="exp-timeline">
          <span className="exp-line" aria-hidden="true">
            <span className="exp-line-fill" />
          </span>
          <ol className="exp-list">
          {experience.map((item) => (
            <li className="exp-item" key={item.role}>
              <span className="exp-dot" aria-hidden="true" />
              <span className="exp-period exp-reveal">{item.period}</span>
              <h3 className="exp-role exp-reveal">{item.role}</h3>
              <p className="exp-org exp-reveal">{item.org}</p>
              <p className="exp-desc exp-reveal">{item.description}</p>
              <ul className="exp-tags exp-reveal">
                {item.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
