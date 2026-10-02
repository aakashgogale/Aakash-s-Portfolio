import { motion } from 'framer-motion';
import { scrollToTarget } from '../lib/motion';
import '../styles/Bio.css';

export default function Bio({ animatedByGSAP = false }) {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const handleGetStartedClick = (e) => {
    e.preventDefault();
    scrollToTarget('#contact');
  };

  return (
    <section id="about" className="bio-section">
      <div className="bio-container">
        {/* Content columns wrapped in motion.div grid to propagate variants correctly */}
        <motion.div 
          className="bio-content-grid"
          variants={animatedByGSAP ? {} : containerVariants}
          initial={animatedByGSAP ? "visible" : "hidden"}
          whileInView={animatedByGSAP ? "visible" : "visible"}
          viewport={animatedByGSAP ? undefined : { once: true, margin: "-100px" }}
        >
          {/* Left Column: Heading + Intro */}
          <motion.div className="bio-col bio-col-left" variants={animatedByGSAP ? {} : fadeUpVariants}>
            <h2 className="bio-heading">Hey!</h2>
            <p className="bio-intro-text">
              I'm Aakash, a developer based in Indore, India, currently working at{' '}
              <strong className="bio-highlight">Appzeto</strong> on TailCircle and WBI.
            </p>
          </motion.div>

          {/* Center Column: Landing placeholder for Hero portrait scroll-morph */}
          <motion.div className="bio-col bio-col-center" variants={animatedByGSAP ? {} : fadeUpVariants}>
            <div className="bio-duotone-placeholder">
              {!animatedByGSAP && (
                <img
                  className="bio-portrait"
                  src="/img/portrait-red.webp"
                  alt="Aakash Gogale in a red-lit studio portrait"
                  width="820"
                  height="1093"
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>
          </motion.div>

          {/* Right Column: Key details + CTA */}
          <motion.div className="bio-col bio-col-right" variants={animatedByGSAP ? {} : fadeUpVariants}>
            <div className="bio-details">
              <p className="bio-detail-paragraph">
                I'm a fullstack developer who loves turning creative ideas into functional designs and code. I enjoy building new things, experimenting with UI design, and bringing innovative concepts to life.
              </p>
              <p className="bio-detail-paragraph">
                At Appzeto, I focus on crafting scalable, high-performance web applications that provide clean, seamless, and user-centric experiences.
              </p>
            </div>
            <motion.a 
              href="#contact" 
              className="bio-cta-btn"
              onClick={handleGetStartedClick}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Let's work together</span>
              <span className="cta-arrow-circle">
                <svg viewBox="0 0 24 24" className="cta-arrow-svg" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
