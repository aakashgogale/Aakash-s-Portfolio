import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Nav.css';

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const menuLinks = [
    { name: 'About Me', target: '#about' },
    { name: 'Services', target: '#services' },
    { name: 'Projects', target: '#work' },
    { name: 'Contact', target: '#contact' },
  ];

  const handleScrollTo = (e, target) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(target);
    if (element) {
      if (window.lenis) {
        window.lenis.scrollTo(element, { offset: 0, duration: 1.5 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Framer Motion Animation Variants for Floating Dropdown Card
  const menuVariants = {
    initial: {
      y: -20,
      x: '-50%',
      scale: 0.95,
      opacity: 0,
    },
    animate: {
      y: 0,
      x: '-50%',
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: {
      y: -20,
      x: '-50%',
      scale: 0.95,
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: 'easeIn',
      },
    },
  };

  const navLinksContainerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
    exit: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const linkVariants = {
    initial: {
      y: 15,
      opacity: 0,
    },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
    exit: {
      y: 10,
      opacity: 0,
      transition: {
        duration: 0.2,
        ease: 'easeIn',
      },
    },
  };

  return (
    <>
      {/* Floating Pill Nav Bar */}
      <motion.nav 
        className="floating-nav-pill"
        initial={{ y: -100, x: '-50%', opacity: 0 }}
        animate={{ y: 0, x: '-50%', opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="nav-logo" onClick={(e) => handleScrollTo(e, '#hero')}>Aakash</span>
        
        <button 
          className={`nav-menu-btn ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <span className="dots">•••</span>
        </button>
      </motion.nav>

      {/* Floating Card Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="floating-card-menu"
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* Top Close Bar inside Menu */}
            <div className="menu-header">
              <span className="menu-logo">Aakash</span>
              <button 
                className="menu-close-btn" 
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* Menu Links */}
            <motion.div 
              className="menu-links"
              variants={navLinksContainerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {menuLinks.map((link) => (
                <div className="menu-link-wrapper" key={link.name}>
                  <motion.a
                    href={link.target}
                    variants={linkVariants}
                    onClick={(e) => handleScrollTo(e, link.target)}
                    className="menu-link"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {link.name}
                  </motion.a>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
