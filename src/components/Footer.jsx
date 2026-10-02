import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/motion';
import { navLinks, profile } from '../data/portfolio';
import RevealText from './ui/RevealText';
import Magnetic from './ui/Magnetic';
import { ArrowIcon } from './ui/Icons';
import useLocalTime from '../hooks/useLocalTime';
import '../styles/Footer.css';

export default function Footer() {
  const ref = useRef(null);
  const time = useLocalTime(profile.timeZone);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    // The watermark rises slower than the page for a sense of depth
    gsap.from('.footer-watermark', {
      yPercent: 60,
      ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom bottom', scrub: true },
    });
  }, { scope: ref });

  const go = (e, target) => {
    e.preventDefault();
    scrollToTarget(target);
  };

  return (
    <footer ref={ref} className="footer">
      <div className="footer-container">
        <div className="footer-cta">
          <div>
            <span className="eyebrow footer-eyebrow">Have an idea?</span>
            <RevealText className="footer-cta-heading">{"Let's build\nsomething great."}</RevealText>
          </div>
          <Magnetic strength={0.3}>
            <a href="#contact" className="footer-cta-circle" onClick={(e) => go(e, '#contact')}>
              <span>Get in touch</span>
              <ArrowIcon className="footer-cta-arrow" />
            </a>
          </Magnetic>
        </div>

        <div className="footer-top">
          <h2 className="footer-tagline">
            Scaling Start-ups<br />for Growth.
          </h2>

          <div className="footer-columns">
            <div className="footer-col">
              <span className="footer-label">/QUICK LINKS</span>
              <div className="footer-pills">
                {[{ name: 'Home', target: '#hero' }, ...navLinks].map((link) => (
                  <a key={link.name} href={link.target} className="footer-pill" onClick={(e) => go(e, link.target)}>
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-col">
              <span className="footer-label">/CONTACT</span>
              <a href={`mailto:${profile.email}`} className="footer-email">{profile.email}</a>
              <div className="footer-socials">
                {profile.socials.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>{profile.location} · {time}</span>
          <a href="#hero" className="footer-top-link" onClick={(e) => go(e, '#hero')}>
            Back to top
            <ArrowIcon className="footer-top-arrow" />
          </a>
        </div>
      </div>

      <div className="footer-watermark" aria-hidden="true">SKY</div>
    </footer>
  );
}
