import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const topLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set('.char', { y: '100%', opacity: 0 });
      gsap.set(subtitleRef.current, { opacity: 0, filter: 'blur(20px)' });
      gsap.set([topLeftRef.current, bottomRightRef.current], { x: -50, opacity: 0 });
      gsap.set('.nav-item', { y: -20, opacity: 0 });

      // Animation timeline
      const tl = gsap.timeline({ delay: 0.3 });

      // Title characters animation
      tl.to('.char', {
        y: '0%',
        opacity: 1,
        duration: 1.2,
        stagger: 0.05,
        ease: 'power4.out',
      });

      // Subtitle fade in with blur
      tl.to(subtitleRef.current, {
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1,
        ease: 'power2.out',
      }, '-=0.4');

      // Corner text slide in
      tl.to([topLeftRef.current, bottomRightRef.current], {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power4.out',
      }, '-=0.6');

      // Navigation items
      tl.to('.nav-item', {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power4.out',
      }, '-=0.4');

    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Split text into characters
  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block overflow-hidden">
        <span className="inline-block">{char === ' ' ? '\u00A0' : char}</span>
      </span>
    ));
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Navigation */}
      <nav 
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center"
      >
        <div className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="Swimming Studio" 
            className="h-8 w-auto opacity-80 hover:opacity-100 transition-opacity"
          />
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['WORK', 'SERVICES', 'STUDIO', 'CONTACT'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="nav-item text-xs tracking-[0.2em] text-white/60 hover:text-white transition-colors line-reveal"
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4">
        {/* Top Left Text */}
        <div 
          ref={topLeftRef}
          className="absolute top-32 left-8 md:left-16 text-left"
        >
          <p className="text-[10px] md:text-xs tracking-[0.3em] text-white/40 uppercase">
            Some water in mind
          </p>
        </div>

        {/* Main Title */}
        <h1 
          ref={titleRef}
          className="font-display text-[15vw] md:text-[12vw] font-bold leading-none tracking-tighter text-white overflow-hidden"
        >
          {splitText('SWIMMING')}
        </h1>

        {/* Subtitle */}
        <h2 
          ref={subtitleRef}
          className="font-display text-[8vw] md:text-[5vw] font-light tracking-[0.5em] text-white/80 mt-2"
        >
          STUDIO
        </h2>

        {/* Bottom Right Text */}
        <div 
          ref={bottomRightRef}
          className="absolute bottom-32 right-8 md:right-16 text-right"
        >
          <p className="text-[10px] md:text-xs tracking-[0.3em] text-white/40 uppercase">
            Some wonders in making
          </p>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
