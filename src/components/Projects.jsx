import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import '../styles/Projects.css';

export default function Projects() {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const projects = [
    {
      id: 1,
      name: 'Damas',
      category: 'Agency Framer Template',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&h=500&q=80',
    },
    {
      id: 2,
      name: 'Najm',
      category: 'SaaS Framer Template',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=500&q=80',
    },
    {
      id: 3,
      name: 'Ximo',
      category: 'SaaS Framer Template',
      image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&h=500&q=80',
    },
    {
      id: 4,
      name: 'Abian',
      category: 'Studio Framer Template',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&h=500&q=80',
    },
  ];

  // GSAP ScrollTrigger card reveals for Row 1 and Row 2 separately
  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)"
    }, (context) => {
      let { isMobile } = context.conditions;

      const staggerValue = isMobile ? 0.1 : 0.15; 
      const yOffset = isMobile ? 30 : 60;

      // Row 1 reveal
      gsap.from('.row-1 .project-card', {
        y: yOffset,
        opacity: 0,
        duration: 0.8,
        stagger: staggerValue,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.row-1',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      // Row 2 reveal
      gsap.from('.row-2 .project-card', {
        y: yOffset,
        opacity: 0,
        duration: 0.8,
        stagger: staggerValue,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.row-2',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });
  }, { scope: containerRef });

  // Custom Cursor Mouse Follower
  const handleMouseMove = (e) => {
    if (window.innerWidth <= 768) return; // Disable custom cursor on mobile
    if (cursorRef.current && hoveredCard !== null) {
      // Position cursor relative to the viewport
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleMouseEnter = (id) => {
    if (window.innerWidth <= 768) return;
    setHoveredCard(id);
    gsap.to(cursorRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (window.innerWidth <= 768) return;
    setHoveredCard(null);
    gsap.to(cursorRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleViewAllClick = (e) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      if (window.lenis) {
        window.lenis.scrollTo(element, { offset: 0, duration: 1.5 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section ref={containerRef} id="work" className="projects-section" onMouseMove={handleMouseMove}>
      {/* Custom Follower Cursor */}
      <div 
        ref={cursorRef} 
        className="projects-custom-cursor"
        style={{
          display: hoveredCard !== null ? 'flex' : 'none',
        }}
      >
        View
      </div>

      <div className="projects-container">
        {/* Header Row */}
        <div className="projects-header">
          <h2 className="projects-heading">
            Featured <br /> Projects
          </h2>
          <a href="#contact" className="view-all-link" onClick={handleViewAllClick}>
            <span>View All Work</span>
            <span className="view-all-arrow-box">
              <svg viewBox="0 0 24 24" className="view-all-arrow-svg">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>

        {/* 2x2 Grid wrapped in animated row groups */}
        <div className="projects-grid">
          {/* Row 1 (first 2 projects) */}
          <div className="projects-row-group row-1">
            {projects.slice(0, 2).map((project) => (
              <div 
                className="project-card" 
                key={project.id}
                onMouseEnter={() => handleMouseEnter(project.id)}
                onMouseLeave={handleMouseLeave}
              >
                <div className="project-image-container">
                  <motion.img 
                    src={project.image} 
                    alt={project.name} 
                    className="project-image"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <div className="project-info">
                  <h3 className="project-name">{project.name}</h3>
                  <span className="project-category">{project.category}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 (second 2 projects) */}
          <div className="projects-row-group row-2">
            {projects.slice(2, 4).map((project) => (
              <div 
                className="project-card" 
                key={project.id}
                onMouseEnter={() => handleMouseEnter(project.id)}
                onMouseLeave={handleMouseLeave}
              >
                <div className="project-image-container">
                  <motion.img 
                    src={project.image} 
                    alt={project.name} 
                    className="project-image"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <div className="project-info">
                  <h3 className="project-name">{project.name}</h3>
                  <span className="project-category">{project.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
