import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Team = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const founders = [
    {
      role: 'Digital Artist',
      roleCn: '数字艺术家',
      description: '用代码与像素构建视觉奇观',
    },
    {
      role: 'Film Director',
      roleCn: '电影导演',
      description: '以镜头语言讲述动人故事',
    },
    {
      role: 'AI Designer',
      roleCn: 'AI设计师',
      description: '探索人工智能的美学边界',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo('.team-title',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.team-title',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Founder cards animation
      gsap.fromTo('.founder-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.founders-grid',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Quote animation
      gsap.fromTo('.team-quote',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.team-quote',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div className="container mx-auto px-8 md:px-16">
        {/* Section Header */}
        <div className="team-title mb-16 text-center">
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase block mb-4">
            The Swimmers
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-light text-white">
            TEAM
          </h2>
        </div>

        {/* Team Description */}
        <div className="team-quote max-w-3xl mx-auto text-center mb-24">
          <p className="text-xl md:text-2xl text-white/70 leading-relaxed">
            Swimming Studio，由三位背景迥异却信念相通的创造者共同创立。
            我们汇集<span className="text-white">数字艺术</span>、
            <span className="text-white">电影叙事</span>与
            <span className="text-white">人工智能设计</span>的基因，
            专注打造下一代高质感、高辨识度的品牌视觉与体验。
          </p>
        </div>

        {/* Founders Grid */}
        <div className="founders-grid grid md:grid-cols-3 gap-8 md:gap-12">
          {founders.map((founder, index) => (
            <div 
              key={index}
              className="founder-card group text-center"
            >
              {/* Abstract Avatar */}
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-white/5 group-hover:from-white/20 group-hover:to-white/10 transition-all duration-500" />
                <div className="absolute inset-2 rounded-full bg-black flex items-center justify-center overflow-hidden">
                  <div 
                    className="w-full h-full opacity-30 group-hover:opacity-50 transition-opacity duration-500"
                    style={{
                      background: `url(/water-abstract-${(index % 2) + 1}.jpg) center/cover`,
                    }}
                  />
                </div>
                {/* Orbiting Ring */}
                <div 
                  className="absolute inset-0 rounded-full border border-white/10 group-hover:border-white/20 transition-colors duration-500"
                  style={{
                    animation: `spin ${20 + index * 5}s linear infinite`,
                  }}
                />
              </div>

              {/* Info */}
              <h3 className="font-display text-2xl text-white mb-1">
                {founder.role}
              </h3>
              <p className="text-sm text-white/40 mb-4">
                {founder.roleCn}
              </p>
              <p className="text-white/50 text-sm">
                {founder.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Quote */}
        <div className="mt-24 text-center">
          <p className="text-lg text-white/40 italic">
            "我们以实验性的创作方式重塑品牌沟通，
            <br className="hidden md:block" />
            让每一次的内容呈现，都兼具效率、传播力与深层的情感表达。"
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Team;
