import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Testimonials.css';

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const testimonialsRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      quote: "Templyo completely changed how I approach building sites in Framer. The templates are not just beautiful, they're actually structured in a way that makes scaling so much easier.",
      name: "Yakoub Kashmiri",
      role: "Marketing Director",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
      backIcon: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="testimonial-card-logo">
          <path d="M50 90 V70" />
          <path d="M40 80 A 10 10 0 0 1 60 80" />
          <path d="M30 80 A 20 20 0 0 1 70 80" />
          <path d="M20 80 A 30 30 0 0 1 80 80" />
          <path d="M10 80 A 40 40 0 0 1 90 80" />
        </svg>
      )
    },
    {
      id: 2,
      quote: "I've tried dozens of Framer templates, but Templyo stands out. Everything feels intentional, from the layout to the smallest interactions.",
      name: "Daniel K.",
      role: "Indie Maker",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
      backIcon: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="testimonial-card-logo">
          <circle cx="50" cy="50" r="14" />
          <path d="M50 14 V26" />
          <path d="M50 74 V86" />
          <path d="M14 50 H26" />
          <path d="M74 50 H86" />
          <path d="M24.5 24.5 L33 33" />
          <path d="M67 67 L75.5 75.5" />
          <path d="M75.5 24.5 L67 33" />
          <path d="M33 67 L24.5 75.5" />
          <path d="M19 38 L29.5 42" />
          <path d="M70.5 58 L81 62" />
          <path d="M81 38 L70.5 42" />
          <path d="M29.5 58 L19 62" />
          <path d="M38 19 L42 29.5" />
          <path d="M58 70.5 L62 81" />
          <path d="M62 19 L58 29.5" />
          <path d="M42 70.5 L38 81" />
        </svg>
      )
    },
    {
      id: 3,
      quote: "Templyo saved me weeks of work. I was able to launch my landing page in a day, and it still looks fully custom.",
      name: "Mark M.",
      role: "Startup Founder",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80",
      backIcon: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" className="testimonial-card-logo">
          <path d="M50 10 L84.6 30 V70 L50 90 L15.4 70 V30 Z" />
          <path d="M50 10 V50 L15.4 30" />
          <path d="M50 50 L84.6 30" />
          <path d="M50 50 V90" />
        </svg>
      )
    },
    {
      id: 4,
      quote: "The quality is insane. Clean structure, smooth animations, and super easy to customize. It feels like a premium product from start to finish.",
      name: "Omar H.",
      role: "Frontend Developer",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80",
      backIcon: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" className="testimonial-card-logo">
          <path d="M25 15 H55 C70 15, 80 25, 80 40 C80 55, 70 65, 55 65 H35 V85 H25 Z" />
          <path d="M35 30 H50 C55 30, 60 35, 60 40 C60 45, 55 50, 50 50 H35 Z" />
          <path d="M80 65 L60 85" />
        </svg>
      )
    },
  ];

  useGSAP(() => {
    // Heading entrance
    gsap.fromTo(
      '.testimonials-heading',
      { filter: 'blur(10px)', opacity: 0, y: 40 },
      {
        filter: 'blur(0px)', opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.testimonials-heading',
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    const innerCards = gsap.utils.toArray('.testimonial-card-inner');

    // PART 1: Entrance Animation (Spin into view showing back/logos)
    gsap.fromTo(
      innerCards,
      { 
        rotationY: -360, // Spin one full rotation
        z: -800,         // Come from far back (circular feel)
        opacity: 0,
        rotationX: 15
      },
      {
        rotationY: 0,    // Land on the back side (0 degrees)
        z: 0,
        opacity: 1,
        rotationX: 0,
        duration: 1.5,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.testimonials-section',
          start: 'top 85%', // Trigger as it enters the viewport
          toggleActions: 'play none none reverse'
        }
      }
    );

    // PART 2: Scrubbed Flip Animation (Flip to front/text on scroll)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.testimonials-section',
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      }
    });

    innerCards.forEach((card, index) => {
      // Staggered flip to the front side (-180 degrees)
      tl.to(
        card,
        { 
          rotationY: -180, 
          duration: 1, 
          ease: 'power2.inOut' 
        },
        index * 0.2 // Stagger timing
      );
    });
  }, { scope: testimonialsRef });

  return (
    <section ref={testimonialsRef} id="testimonials" className="testimonials-section">
      <div className="testimonials-container">
        <h2 className="testimonials-heading">Testimonials</h2>
        
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card-wrapper" key={t.id}>
              <div className="testimonial-card-inner">
                
                <div className="card-face card-face-back">
                  {t.backIcon}
                </div>

                <div className="card-face card-face-front">
                  <div className="testimonial-quote">
                    “{t.quote}”
                  </div>
                  
                  <div className="testimonial-profile">
                    <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                    <div className="testimonial-meta">
                      <span className="testimonial-name">{t.name}</span>
                      <span className="testimonial-role">{t.role}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
