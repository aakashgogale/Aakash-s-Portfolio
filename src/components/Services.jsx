import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import '../styles/Services.css';

export default function Services() {
  const servicesRef = useRef(null);

  const servicesList = [
    {
      title: 'Frontend Development',
      tags: ['React.js', 'Tailwind CSS', 'Micro-Animations'],
    },
    {
      title: 'Backend Engineering',
      tags: ['REST APIs', 'Database Design', 'Server Logic'],
    },
    {
      title: 'Mobile App Development',
      tags: ['React Native', 'iOS & Android', 'Cross-Platform'],
    },
    {
      title: 'Custom Dashboards',
      tags: ['CRM Portals', 'Admin Panels', 'Data Analytics'],
    },
  ];

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)"
    }, (context) => {
      let { isMobile } = context.conditions;

      gsap.from('.services-row', {
        y: isMobile ? 30 : 60,
        x: isMobile ? 0 : -25, // Remove x translation on mobile to avoid overflow
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });
  }, { scope: servicesRef });

  return (
    <section ref={servicesRef} id="services" className="services-section">
      <div className="services-container">
        <h2 className="services-heading">Services</h2>
        
        <div className="services-list">
          {servicesList.map((service, index) => (
            <div className="services-row" key={index}>
              <div className="service-title-col">
                <h3 className="service-title">{service.title}</h3>
              </div>
              <div className="service-tags-col">
                {service.tags.map((tag, tagIdx) => (
                  <span className="service-tag" key={tagIdx}>
                    {tagIdx > 0 && <span className="tag-separator"> • </span>}
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
