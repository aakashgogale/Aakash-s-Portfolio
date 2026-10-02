import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_OUT } from '../../lib/motion';
import ProjectVisual from './ProjectVisual';
import { ArrowIcon, ExternalIcon, GithubIcon } from '../ui/Icons';
import '../../styles/CaseStudy.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT, delay: 0.25 + i * 0.07 } }),
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectCaseStudy({ project, index, total, nextName, onClose, onNext }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const returnFocusRef = useRef(null);
  const isOpen = Boolean(project);

  // Pause smooth scroll, lock the page and manage focus while open
  useEffect(() => {
    if (!isOpen) return undefined;
    returnFocusRef.current = document.activeElement;
    window.lenis?.stop();
    document.documentElement.classList.add('cs-open');
    const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 50);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('cs-open');
      window.lenis?.start();
      returnFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  // Jump back to the top when switching to the next project
  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [project?.slug]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="cs-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.2 } }}
          onClick={onClose}
        >
          <motion.article
            ref={panelRef}
            className="cs-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cs-title"
            data-lenis-prevent
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ '--cs-accent': project.theme.accent }}
          >
            <header className="cs-topbar">
              <span className="cs-topbar-label">
                Case study <span className="cs-topbar-count">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              </span>
              <button ref={closeRef} type="button" className="cs-close" onClick={onClose} aria-label="Close case study">
                <span aria-hidden="true">Close</span>
                <span className="cs-close-x" aria-hidden="true" />
              </button>
            </header>

            <div className="cs-body" key={project.slug}>
              <div className="cs-intro">
                <motion.p className="cs-type" variants={fadeUp} initial="hidden" animate="show" custom={0}>
                  {project.type} · {project.year}
                </motion.p>
                <motion.h2 id="cs-title" className="cs-title" variants={fadeUp} initial="hidden" animate="show" custom={1}>
                  {project.name}
                </motion.h2>
                <motion.p className="cs-tagline" variants={fadeUp} initial="hidden" animate="show" custom={2}>
                  {project.tagline}
                </motion.p>
              </div>

              <motion.div className="cs-hero" variants={fadeUp} initial="hidden" animate="show" custom={3}>
                <ProjectVisual project={project} eager />
              </motion.div>

              <motion.dl className="cs-meta" variants={fadeUp} initial="hidden" animate="show" custom={4}>
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>{project.type}</dd>
                </div>
                <div>
                  <dt>Links</dt>
                  <dd className="cs-meta-links">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        Live site <ExternalIcon className="cs-ext" />
                      </a>
                    )}
                    {project.code && (
                      <a href={project.code} target="_blank" rel="noopener noreferrer">
                        Source <ExternalIcon className="cs-ext" />
                      </a>
                    )}
                  </dd>
                </div>
              </motion.dl>

              <section className="cs-section">
                <h3 className="cs-section-label">Overview</h3>
                <div className="cs-section-content">
                  <p className="cs-overview">{project.overview}</p>
                </div>
              </section>

              <section className="cs-section">
                <h3 className="cs-section-label">What I built</h3>
                <ol className="cs-highlights cs-section-content">
                  {project.highlights.map((h, i) => (
                    <li key={i}>
                      <span className="cs-highlight-num">{String(i + 1).padStart(2, '0')}</span>
                      <p>{h}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="cs-section">
                <h3 className="cs-section-label">Stack</h3>
                <ul className="cs-stack cs-section-content">
                  {project.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </section>

              {project.images.gallery?.length > 0 && (
                <section className="cs-gallery">
                  {project.images.gallery.map((src, i) => (
                    <figure className="cs-shot" key={src}>
                      <div className="pv-bar" aria-hidden="true">
                        <span className="pv-dots"><i /><i /><i /></span>
                      </div>
                      <img src={src} alt={`${project.name} screen ${i + 2}`} width="1280" height="800" loading="lazy" decoding="async" />
                    </figure>
                  ))}
                </section>
              )}

              <div className="cs-actions">
                {project.live && (
                  <a className="pill-btn pill-btn--light" href={project.live} target="_blank" rel="noopener noreferrer">
                    Visit live site
                    <span className="pill-btn-arrow"><ArrowIcon /></span>
                  </a>
                )}
                {project.code && (
                  <a className="cs-ghost-btn" href={project.code} target="_blank" rel="noopener noreferrer">
                    <GithubIcon className="cs-gh" /> View source
                  </a>
                )}
              </div>

              <button type="button" className="cs-next" onClick={onNext}>
                <span className="cs-next-label">Next project</span>
                <span className="cs-next-name">
                  {nextName}
                  <ArrowIcon className="cs-next-arrow" />
                </span>
              </button>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
