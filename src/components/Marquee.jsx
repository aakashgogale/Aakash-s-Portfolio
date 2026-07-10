import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Marquee.css';

gsap.registerPlugin(ScrollTrigger);

export default function Marquee() {
  const marqueeRef = useRef(null);

  const fullText = "From idea to launch. Clean, scalable digital products built to move fast, stay simple, and perform in real-world use, driven by clarity, structured systems, and intentional design.";

  useGSAP(() => {
    const words = gsap.utils.toArray('.reveal-word');
    
    // Create ScrollTrigger timeline on the section container
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: marqueeRef.current,
        start: 'top 10%', // Pins the 80vh section at y=10vh so text is centered at y=50vh
        end: '+=120%', // Scroll distance to complete the pin and reveal
        scrub: 1,
        pin: true, // Pins the viewport to keep the text centered
        anticipatePin: 1, // Lookahead calculation for buttery-smooth pinning transition
        invalidateOnRefresh: true,
      },
    });

    // Stagger word color from a brighter gray to solid dark
    tl.fromTo(
      words,
      { 
        opacity: 0.45, // Brighter and visible on load
        color: '#8e8e8e'
      },
      {
        opacity: 1,
        color: '#121212',
        stagger: 0.1,
        ease: 'none',
      }
    );
  }, { scope: marqueeRef });

  return (
    <section ref={marqueeRef} id="marquee" className="marquee-section">
      <div className="marquee-container">
        <h2 className="marquee-text">
          {/* Split the entire sentence so every word starts at low opacity and turns black */}
          {fullText.split(' ').map((word, index) => (
            <span key={index} className="reveal-word">
              {word}{' '}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
