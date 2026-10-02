import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, EASE_OUT, onIntroDone, scrollToTarget } from '../lib/motion';
import { navLinks, profile } from '../data/portfolio';
import useLocalTime from '../hooks/useLocalTime';
import '../styles/Nav.css';

const menuVariants = {
  initial: { y: -16, x: '-50%', scale: 0.96, opacity: 0 },
  animate: { y: 0, x: '-50%', scale: 1, opacity: 1, transition: { duration: 0.5, ease: EASE_OUT } },
  exit: { y: -12, x: '-50%', scale: 0.97, opacity: 0, transition: { duration: 0.25, ease: 'easeIn' } },
};

const listVariants = {
  animate: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const itemVariants = {
  initial: { y: '100%' },
  animate: { y: '0%', transition: { duration: 0.6, ease: EASE_OUT } },
  exit: { y: '100%', transition: { duration: 0.2, ease: 'easeIn' } },
};

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const hiddenRef = useRef(false);
  const time = useLocalTime(profile.timeZone);

  useEffect(() => onIntroDone(() => setReady(true)), []);

  // Scroll progress hairline + hide-on-scroll-down pill
  useGSAP(() => {
    gsap.to('.scroll-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });

    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const next = self.direction === 1 && self.scroll() > 240;
        if (next !== hiddenRef.current) {
          hiddenRef.current = next;
          setHidden(next);
        }
      },
    });
  });

  // Track the section currently in view for the menu indicator
  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.target)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Close on Escape / outside click
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e) => {
      if (!menuRef.current?.contains(e.target) && !buttonRef.current?.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClick);
    };
  }, [isOpen]);

  const go = (e, target) => {
    e.preventDefault();
    setIsOpen(false);
    scrollToTarget(target);
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />

      <motion.nav
        className="floating-nav-pill"
        aria-label="Primary"
        initial={{ y: -100, x: '-50%', opacity: 0 }}
        animate={ready ? { y: hidden && !isOpen ? -110 : 0, x: '-50%', opacity: 1 } : undefined}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      >
        <a href="#hero" className="nav-logo" onClick={(e) => go(e, '#hero')}>
          {profile.available && <span className="nav-status-dot" aria-hidden="true" />}
          {profile.shortName}
        </a>

        <span className="nav-time" aria-label={`Local time in ${profile.location}`}>
          {time} IST
        </span>

        <button
          ref={buttonRef}
          className={`nav-menu-btn ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen((o) => !o)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="site-menu"
        >
          <span className="nav-menu-lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="site-menu"
            ref={menuRef}
            className="floating-card-menu"
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="menu-header">
              <span className="menu-label">Menu</span>
              <span className="menu-label">{time} · {profile.location}</span>
            </div>

            <motion.ul className="menu-links" variants={listVariants} initial="initial" animate="animate" exit="exit">
              {navLinks.map((link, i) => (
                <li className="menu-link-wrapper" key={link.name}>
                  <motion.a
                    href={link.target}
                    variants={itemVariants}
                    onClick={(e) => go(e, link.target)}
                    className={`menu-link ${active === link.target ? 'is-active' : ''}`}
                    aria-current={active === link.target ? 'true' : undefined}
                  >
                    <span className="menu-link-index">0{i + 1}</span>
                    <span className="menu-link-text">{link.name}</span>
                  </motion.a>
                </li>
              ))}
            </motion.ul>

            <div className="menu-footer">
              <a href={`mailto:${profile.email}`} className="menu-email">{profile.email}</a>
              <div className="menu-socials">
                {profile.socials.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
