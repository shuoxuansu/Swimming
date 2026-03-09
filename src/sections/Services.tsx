import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Sparkles, Film, Palette, Volume2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  id: string;
  number: string;
  title: string;
  titleEn: string;
  description: string;
  icon: React.ReactNode;
}

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState<string | null>(null);

  const services: Service[] = [
    {
      id: 'creative',
      number: '01',
      title: '创意与叙事',
      titleEn: 'Creative & Narrative',
      description: '从概念构思到脚本撰写，我们为每一个项目打造独特的叙事框架。结合品牌调性与目标受众，创造引人入胜的故事情节。',
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      id: 'ai-visual',
      number: '02',
      title: 'AI生成视觉',
      titleEn: 'AI Generated Visuals',
      description: '利用最新的AI技术，生成高质感、高辨识度的视觉内容。从静态图像到动态影像，突破传统制作的边界。',
      icon: <Palette className="w-5 h-5" />,
    },
    {
      id: 'post-production',
      number: '03',
      title: '后期制作',
      titleEn: 'Post Production',
      description: '剪辑、调色、合成，每一个环节都追求极致。我们的后期团队确保每一帧画面都达到电影级品质。',
      icon: <Film className="w-5 h-5" />,
    },
    {
      id: 'sound',
      number: '04',
      title: '声音设计',
      titleEn: 'Sound Design',
      description: '定制音效与配乐，为视觉内容注入灵魂。从环境音到原创音乐，打造沉浸式的视听体验。',
      icon: <Volume2 className="w-5 h-5" />,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo('.services-title',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.services-title',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Service items animation
      gsap.fromTo('.service-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.services-list',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Line animations
      gsap.fromTo('.service-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.services-list',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleService = (id: string) => {
    setActiveService(activeService === id ? null : id);
  };

  return (
    <section 
      ref={sectionRef}
      id="services"
      className="relative py-32 overflow-hidden"
    >
      <div className="container mx-auto px-8 md:px-16">
        {/* Section Header */}
        <div className="services-title mb-16">
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase block mb-4">
            Our Services
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-light text-white">
            SERVICES
          </h2>
        </div>

        {/* Services List */}
        <div className="services-list">
          {services.map((service) => (
            <div key={service.id} className="service-item">
              {/* Divider Line */}
              <div className="service-line h-px bg-white/10 origin-left" />
              
              {/* Service Header */}
              <button
                onClick={() => toggleService(service.id)}
                className="w-full py-8 flex items-center justify-between group"
              >
                <div className="flex items-center gap-8">
                  <span className="text-xs text-white/30 font-mono">
                    {service.number}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="text-white/40 group-hover:text-white/60 transition-colors">
                      {service.icon}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display text-white group-hover:text-white/80 transition-colors">
                      {service.title}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden md:block text-sm text-white/30">
                    {service.titleEn}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 text-white/40 transition-transform duration-300 ${activeService === service.id ? 'rotate-180' : ''}`}
                  />
                </div>
              </button>

              {/* Expandable Content */}
              <div 
                className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeService === service.id ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="pb-8 pl-16 md:pl-24 pr-8">
                  <div className="relative">
                    {/* Scan line effect */}
                    <div 
                      className={`absolute left-0 top-0 w-px h-full bg-gradient-to-b from-white/30 to-transparent transition-opacity duration-300 ${activeService === service.id ? 'opacity-100' : 'opacity-0'}`}
                      style={{
                        animation: activeService === service.id ? 'scan-line 2s ease-in-out infinite' : 'none',
                      }}
                    />
                    <p className="text-white/60 leading-relaxed max-w-2xl pl-6">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Final Line */}
          <div className="service-line h-px bg-white/10 origin-left" />
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 right-0 w-1/3 h-1/2 -translate-y-1/2 pointer-events-none">
        <div 
          className="w-full h-full bg-gradient-radial from-white/[0.02] to-transparent rounded-full blur-3xl"
          style={{ animation: 'pulse-glow 10s ease-in-out infinite' }}
        />
      </div>

      <style>{`
        @keyframes scan-line {
          0%, 100% { transform: translateY(0); opacity: 0.3; }
          50% { transform: translateY(100%); opacity: 0.6; }
        }
      `}</style>
    </section>
  );
};

export default Services;
