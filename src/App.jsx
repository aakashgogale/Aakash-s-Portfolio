import useLenis from './hooks/useLenis';
import Nav from './components/Nav';
import HeroToIntroTransition from './components/HeroToIntroTransition';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // Initialize global Lenis smooth scrolling and sync it with GSAP's ScrollTrigger ticker
  useLenis();

  return (
    <>
      {/* Global SVG paper-like grain/noise overlay */}
      <div className="noise-overlay" />

      {/* Structured Sections */}
      <Nav />
      <main>
        <HeroToIntroTransition />
        <Marquee />
        <Services />
        <Projects />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
