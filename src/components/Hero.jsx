import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ animatedByGSAP = false }) {
  const heroRef = useRef(null);
  const portraitRef = useRef(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)"
    }, (context) => {
      let { isDesktop, isMobile } = context.conditions;

      // 1. Initial page load fade-ins
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-title-line-1', { y: isMobile ? 60 : 100, opacity: 0, duration: 1.0, delay: 0.2 })
        .from('.hero-title-line-2', { y: isMobile ? 60 : 100, opacity: 0, duration: 1.0 }, '-=0.8')
        .from('.hero-portrait-placeholder', { scale: 0.9, opacity: 0, duration: 1.2 }, '-=0.8')
        .from('.hero-bottom-left span', { x: -40, opacity: 0, duration: 0.8 }, '-=1.0')
        .from('.hero-bottom-right span', { x: 40, opacity: 0, duration: 0.8 }, '-=1.0')
        .from('.sparkle-left .shape-anim-wrapper', { scale: 0, opacity: 0, duration: 0.8 }, '-=1.0')
        .from('.sparkle-right .shape-anim-wrapper', { scale: 0, opacity: 0, duration: 0.8 }, '-=1.0');

      // 2. Slow continuous floating + rotating loops for SVGs
      gsap.to('.sparkle-left .shape-anim-wrapper', {
        y: isMobile ? 5 : 10,
        rotation: 360,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.sparkle-right .shape-anim-wrapper', {
        y: isMobile ? -5 : -10,
        rotation: -360,
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      if (animatedByGSAP) {
        return;
      }

      // 3. Dynamic Scroll Trigger for Portrait Image morphing down to Bio section
      const morphTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'bottom bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        }
      });

      if (isDesktop) {
        const targetY = () => {
          const heroImg = document.querySelector('.hero-portrait-wrapper');
          const bioCard = document.querySelector('.bio-duotone-placeholder');
          if (heroImg && bioCard) {
            const heroRect = heroImg.getBoundingClientRect();
            const bioRect = bioCard.getBoundingClientRect();
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const heroTop = heroRect.top + scrollTop;
            const bioTop = bioRect.top + scrollTop;
            return bioTop - heroTop;
          }
          return window.innerHeight * 0.85;
        };

        const targetWidth = () => {
          const bioCard = document.querySelector('.bio-duotone-placeholder');
          return bioCard ? bioCard.offsetWidth : 320;
        };

        const targetHeight = () => {
          const bioCard = document.querySelector('.bio-duotone-placeholder');
          return bioCard ? bioCard.offsetHeight : 400;
        };

        // Morph the wrapper position and dimensions smoothly
        morphTimeline.to('.hero-portrait-wrapper', {
          y: targetY,
          width: targetWidth,
          height: targetHeight,
          borderRadius: '24px',
          boxShadow: '0 24px 50px rgba(255, 51, 0, 0.15)',
          ease: 'power2.inOut',
          duration: 1,
        }, 0);

        // Continuous 3D flip (0 to 180 degrees) over the entire scroll path
        morphTimeline.to('.hero-portrait-wrapper', {
          rotationY: 180, // 3D Flip
          ease: 'none',
          duration: 1,
        }, 0);
      } else {
        // On Mobile: Simplistic fade out and flip, instead of flying to bio section
        morphTimeline.to('.hero-portrait-wrapper', {
          opacity: 0.2,
          scale: 0.8,
          rotationY: 180, // 3D Flip
          ease: 'none',
          duration: 1,
        }, 0);
      }
    });
  }, { scope: heroRef });

  // 4. Mouse Move Cursor Parallax (shapes shift opposite to cursor)
  useEffect(() => {
    // Only execute parallax on desktop
    if (window.innerWidth <= 768) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      const xForce = 0.04;
      const yForce = 0.04;
      
      // Calculate offset from center
      const xPos = -(clientX - width / 2) * xForce;
      const yPos = -(clientY - height / 2) * yForce;

      gsap.to('.sparkle-left.shape-parallax-wrapper', {
        x: xPos,
        y: yPos,
        duration: 1.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      gsap.to('.sparkle-right.shape-parallax-wrapper', {
        x: xPos * 1.3,
        y: yPos * 1.3,
        duration: 1.4,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={heroRef} id="hero" className="hero-section">
      {/* Main Headline Container */}
      <div className="hero-title-container">
        {/* Left Floating Shape */}
        <div className="sparkle-left shape-parallax-wrapper">
          <div className="shape-anim-wrapper">
            <svg viewBox="0 0 100 100" className="glossy-svg">
              <defs>
                <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e1e1e" />
                  <stop offset="100%" stopColor="#080808" />
                </linearGradient>
                <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              <path 
                d="M50,5 C50,35 65,50 95,50 C65,50 50,65 50,95 C50,65 35,50 5,50 C35,50 50,35 50,5 Z" 
                fill="url(#glassGrad)" 
                stroke="url(#rimGrad)" 
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>

        {/* Heading lines with mask overlay for nice entrance */}
        <h1 className="hero-headline">
          <div className="title-line-mask">
            <span className="hero-title-line-1">SOFTWARE</span>
          </div>
          <div className="title-line-mask">
            <span className="hero-title-line-2">DEVELOPER</span>
          </div>
        </h1>

        {/* Right Floating Shape */}
        <div className="sparkle-right shape-parallax-wrapper">
          <div className="shape-anim-wrapper">
            <svg viewBox="0 0 100 100" className="glossy-svg">
              <defs>
                <linearGradient id="glassGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#252525" />
                  <stop offset="100%" stopColor="#0a0a0a" />
                </linearGradient>
                <linearGradient id="rimGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <path 
                d="M65,5 L25,55 L50,55 L35,95 L75,45 L50,45 Z" 
                fill="url(#glassGrad2)" 
                stroke="url(#rimGrad2)" 
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Metadata & Portrait Row */}
      <div className="hero-bottom-row">
        <div className="hero-bottom-left"><span>©2026</span></div>
        
        {/* Unified Portrait Photo Container with Placeholder to prevent layout shifts */}
        <div className="hero-portrait-placeholder">
          <div className="hero-portrait-wrapper">
            {/* Front Face: imgone.png */}
            <div className="portrait-face front-face">
              <img 
                ref={portraitRef}
                src="/img/imgone.png" 
                alt="Aakash Portrait Front" 
                className="hero-portrait"
              />
            </div>
            
            {/* Back Face: imgtwo.png */}
            <div className="portrait-face back-face">
              <img 
                src="/img/imgtwo.png" 
                alt="Aakash Portrait Back" 
                className="hero-portrait"
              />
            </div>
          </div>
        </div>

        <div className="hero-bottom-right"><span>/CREATING SINCE 2020</span></div>
      </div>
    </section>
  );
}
