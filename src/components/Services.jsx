import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/motion';
import { services } from '../data/portfolio';
import RevealText from './ui/RevealText';
import { ArrowIcon } from './ui/Icons';
import '../styles/Services.css';

export default function Services() {
  const servicesRef = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    gsap.utils.toArray('.services-row').forEach((row) => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: row, start: 'top 90%', once: true },
      });
      tl.from(row.querySelector('.services-line'), { scaleX: 0, duration: 1.2, ease: 'expo.inOut' });
      const inner = row.querySelector('.services-row-inner');
      if (inner) tl.from(inner, { y: 50, opacity: 0, duration: 1, ease: 'expo.out' }, 0.2);
    });
  }, { scope: servicesRef });

  return (
    <section ref={servicesRef} id="services" className="services-section">
      <div className="services-container">
        <div className="services-header">
          <div>
            <span className="eyebrow">Services</span>
            <RevealText className="services-heading">{'How I can\nhelp you'}</RevealText>
          </div>
          <p className="services-intro">
            I build products end to end — interface, API and infrastructure — so ideas ship as one
            coherent, fast experience.
          </p>
        </div>

        <ul className="services-list">
          {services.map((service, index) => (
            <li className="services-row" key={service.title}>
              <span className="services-line" aria-hidden="true" />
              <a
                href="#contact"
                className="services-row-inner"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#contact');
                }}
              >
                <span className="service-number">0{index + 1}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <span className="service-tags">
                  {service.tags.map((tag) => (
                    <span className="service-tag" key={tag}>{tag}</span>
                  ))}
                </span>
                <span className="service-arrow" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </a>
            </li>
          ))}
          <li className="services-row services-row--end" aria-hidden="true">
            <span className="services-line" />
          </li>
        </ul>
      </div>
    </section>
  );
}
