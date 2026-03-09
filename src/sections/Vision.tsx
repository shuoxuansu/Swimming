import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Vision = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax for image
      gsap.to(imageRef.current, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Content reveal
      gsap.fromTo(contentRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Feature items stagger
      gsap.fromTo('.vision-feature',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.vision-features',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: '高定级 AI 视频内容',
      desc: '从概念到成片，品质与审美绝不妥协',
    },
    {
      title: '实验性视觉语言',
      desc: '打破模板，融合艺术、电影与算法',
    },
    {
      title: '深度策略驱动叙事',
      desc: '构建能与用户产生情感共鸣的故事场域',
    },
    {
      title: '从平面到动态',
      desc: 'AI 是核心生产力，想象力是真正的导演',
    },
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen py-32 overflow-hidden"
    >
      <div className="container mx-auto px-8 md:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <div 
            ref={imageRef}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
            <img 
              src="/water-abstract-1.jpg" 
              alt="Abstract Water"
              className="w-full h-full object-cover"
            />
            {/* Overlay Text */}
            <div className="absolute bottom-8 left-8 right-8 z-20">
              <span className="text-[10px] tracking-[0.3em] text-white/50 uppercase">
                The Vision
              </span>
            </div>
          </div>

          {/* Content Side */}
          <div ref={contentRef}>
            <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-light leading-tight mb-8 text-white">
              品牌下一代视觉内容的
              <br />
              <span className="text-white/60">先锋创作者</span>
            </h3>

            <p className="text-lg text-white/60 mb-12 leading-relaxed">
              我们将自己定位为品牌下一代视觉内容的先锋创作者。
              在这里，你将看到实验性的视觉语言与深度策略驱动的叙事完美结合。
            </p>

            {/* Features */}
            <div className="vision-features space-y-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="vision-feature group flex items-start gap-4 p-4 -mx-4 rounded-lg hover:bg-white/[0.03] transition-colors cursor-default"
                >
                  <span className="text-xs text-white/30 font-mono mt-1">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="text-white group-hover:text-white/90 transition-colors mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-white/40">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
