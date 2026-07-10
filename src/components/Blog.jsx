import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import '../styles/Blog.css';

export default function Blog() {
  const blogRef = useRef(null);

  const posts = [
    {
      id: 1,
      date: 'Jun 24, 2026',
      title: 'Building Fast Through Clear Design',
      excerpt: 'How thoughtful visual systems create a stronger sense of reliability for modern web brands.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&h=450&q=80',
    },
    {
      id: 2,
      date: 'May 18, 2026',
      title: 'Recreating Circular Scrolling in React',
      excerpt: 'A deep dive into building lightweight math-driven carousels using CSS variables and basic hooks.',
      image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=600&h=450&q=80',
    },
  ];

  useGSAP(() => {
    gsap.from('.blog-card-item', {
      y: 60,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: blogRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });
  }, { scope: blogRef });

  const handleCTAClick = (e) => {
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
    <section ref={blogRef} id="thoughts" className="blog-section">
      <div className="blog-container">
        <h2 className="blog-heading">Thoughts</h2>
        
        <div className="blog-grid">
          {posts.map((post) => (
            <div className="blog-card-item post-card" key={post.id}>
              {/* Full-bleed grayscale image */}
              <div className="blog-image-wrapper">
                <img src={post.image} alt={post.title} className="blog-image" />
                <div className="blog-gradient-overlay" />
              </div>
              
              {/* Overlay Content */}
              <div className="blog-content">
                <span className="blog-date">{post.date}</span>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
              </div>
            </div>
          ))}
          
          {/* CTA Card (3rd Column) */}
          <div className="blog-card-item cta-card">
            <div className="cta-card-content">
              <h3 className="cta-card-heading">
                See how I think about frontend design — explore our blog.
              </h3>
              <a href="#contact" className="blog-cta-link" onClick={handleCTAClick}>
                <span>View All Posts</span>
                <span className="blog-cta-arrow-circle">
                  <svg viewBox="0 0 24 24" className="blog-cta-arrow-svg">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
