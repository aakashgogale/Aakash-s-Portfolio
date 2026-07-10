import '../styles/Footer.css';

export default function Footer() {
  const handleScrollTo = (e, target) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) {
      if (window.lenis) {
        window.lenis.scrollTo(element, { offset: 0, duration: 1.5 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const links = [
    { name: 'Home', target: '#hero' },
    { name: 'About Me', target: '#about' },
    { name: 'Services', target: '#services' },
    { name: 'Work', target: '#work' },
    { name: 'Contact', target: '#contact' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Top Area: Tagline & Details */}
        <div className="footer-top">
          <h2 className="footer-tagline">
            Scaling Start-ups<br />for Growth.
          </h2>
          
          <div className="footer-columns">
            {/* Quick Links Column */}
            <div className="footer-col">
              <span className="footer-label">/QUICK LINKS</span>
              <div className="footer-pills">
                {links.map((link) => (
                  <a 
                    key={link.name}
                    href={link.target} 
                    className="footer-pill"
                    onClick={(e) => handleScrollTo(e, link.target)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Column */}
            <div className="footer-col">
              <span className="footer-label">/CONTACT</span>
              <a href="mailto:aakashgogale123@gmail.com" className="footer-email">
                aakashgogale123@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Thin Copyright Row */}
        <div className="footer-bottom">
          <span>© 2026 Aakash Gogale. All rights reserved.</span>
          <span>Designed & Built by Aakash</span>
        </div>

        {/* Giant Watermark Background Wordmark */}
        <div className="footer-watermark">
          SKY
        </div>
      </div>
    </footer>
  );
}
