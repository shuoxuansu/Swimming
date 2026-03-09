import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Components
import LiquidBackground from './components/LiquidBackground';
import CustomCursor from './components/CustomCursor';

// Sections
import Hero from './sections/Hero';
import Philosophy from './sections/Philosophy';
import Vision from './sections/Vision';
import Works from './sections/Works';
import Services from './sections/Services';
import Team from './sections/Team';
import Footer from './sections/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const scrollTriggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Disable all ScrollTrigger animations
      ScrollTrigger.getAll().forEach(st => st.kill());
      return;
    }

    // Initialize smooth scroll behavior
    const ctx = gsap.context(() => {
      // Refresh ScrollTrigger on load
      ScrollTrigger.refresh();

      // Setup global scroll snap (optional, for section-based scrolling)
      // ScrollTrigger.create({
      //   snap: {
      //     snapTo: 1 / (document.querySelectorAll('section').length - 1),
      //     duration: { min: 0.2, max: 0.5 },
      //     delay: 0.1,
      //     ease: 'power1.inOut',
      //   },
      // });
    }, mainRef);

    // Cleanup function
    return () => {
      ctx.revert();
      // Kill only the ScrollTriggers we created
      scrollTriggersRef.current.forEach(st => st.kill());
      scrollTriggersRef.current = [];
    };
  }, []);

  return (
    <div ref={mainRef} className="relative bg-black min-h-screen">
      {/* Film Grain Overlay */}
      <div className="film-grain" />

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Liquid Background */}
      <LiquidBackground />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <Philosophy />
        <Vision />
        <Works />
        <Services />
        <Team />
        <Footer />
      </main>
    </div>
  );
}

export default App;
