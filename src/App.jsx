import useLenis from './hooks/useLenis';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import HeroToIntroTransition from './components/HeroToIntroTransition';
import Marquee from './components/Marquee';
import TechMarquee from './components/TechMarquee';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // Global Lenis smooth scrolling, synced with GSAP's ScrollTrigger ticker
  useLenis();

  return (
    <>
      <a href="#work" className="skip-link">Skip to projects</a>
      <Preloader />
      <Cursor />

      {/* Paper-like grain overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      <Nav />
      <main>
        <HeroToIntroTransition />
        <Marquee />
        <TechMarquee />
        <Services />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
