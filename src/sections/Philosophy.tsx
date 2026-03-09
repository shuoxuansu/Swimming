import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRefs = useRef<HTMLParagraphElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Text paragraphs animation
      textRefs.current.forEach((text, index) => {
        gsap.fromTo(text,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: text,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Word highlight animation
      const words = document.querySelectorAll('.highlight-word');
      words.forEach((word) => {
        gsap.fromTo(word,
          { color: 'rgba(255, 255, 255, 0.4)' },
          {
            color: 'rgba(255, 255, 255, 1)',
            duration: 0.5,
            scrollTrigger: {
              trigger: word,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLParagraphElement | null) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="studio"
      className="relative min-h-screen flex flex-col justify-center py-32 px-8 md:px-16 lg:px-24"
    >
      {/* Background Water Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-radial from-white/[0.02] to-transparent rounded-full blur-3xl"
          style={{ animation: 'pulse-glow 8s ease-in-out infinite' }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Label */}
        <div className="mb-12">
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
            Philosophy
          </span>
        </div>

        {/* Main Title */}
        <h2 
          ref={titleRef}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-16 text-white"
        >
          <span className="highlight-word">流动</span>，
          <span className="highlight-word">变化</span>，
          <br />
          <span className="highlight-word">永不停歇</span>的前进。
        </h2>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-24">
          <p 
            ref={addToRefs}
            className="text-lg md:text-xl leading-relaxed text-white/70"
          >
            在 AI 席卷一切的确定性面前，我们珍视的恰恰是那份
            <span className="text-white">不确定性</span>
            ——创意如同水流，没有固定的形状，却拥有塑造万物、穿透缝隙的能量。
          </p>

          <p 
            ref={addToRefs}
            className="text-lg md:text-xl leading-relaxed text-white/70"
          >
            我们不愿站在岸边观望，也不甘随波逐流。我们选择在其中
            <span className="text-white">游动</span>
            ，保持敏锐，保持前行，以最前沿的审美与技术，推动每一次创作抵达未曾涉足的彼岸。
          </p>
        </div>

        {/* Decorative Line */}
        <div className="mt-24 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
          <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase">
            Swim Deeper
          </span>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
