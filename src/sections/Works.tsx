import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  year: string;
}

const Works = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Neon Dreams',
      category: 'Fashion AI Film',
      image: '/fashion-ai-1.jpg',
      year: '2024',
    },
    {
      id: 2,
      title: 'Liquid Metal',
      category: 'Brand Campaign',
      image: '/fashion-ai-2.jpg',
      year: '2024',
    },
    {
      id: 3,
      title: 'Ethereal Flow',
      category: 'Experimental',
      image: '/fashion-ai-3.jpg',
      year: '2023',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo('.works-title',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.works-title',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Project cards animation
      gsap.fromTo('.project-card',
        { y: 80, opacity: 0, rotateX: 20 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Parallax for each project
      projects.forEach((_, index) => {
        const speed = index % 2 === 0 ? -80 : -120;
        gsap.to(`.project-${index}`, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: `.project-${index}`,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="work"
      className="relative py-32 overflow-hidden"
    >
      <div className="container mx-auto px-8 md:px-16">
        {/* Section Header */}
        <div className="works-title flex justify-between items-end mb-16">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase block mb-4">
              Selected Works
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-light text-white">
              WORKS
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors group">
            View All
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid md:grid-cols-12 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card project-${index} relative group cursor-pointer
                ${index === 0 ? 'md:col-span-7' : ''}
                ${index === 1 ? 'md:col-span-5 md:mt-24' : ''}
                ${index === 2 ? 'md:col-span-6 md:col-start-4' : ''}
              `}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="w-16 h-16 rounded-full border border-white/50 flex items-center justify-center">
                    <Play className="w-6 h-6 text-white ml-1" />
                  </div>
                </div>

                {/* RGB Split Effect on Hover */}
                <div 
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0'}`}
                  style={{
                    background: 'linear-gradient(45deg, rgba(255,0,0,0.1) 0%, transparent 50%, rgba(0,0,255,0.1) 100%)',
                    mixBlendMode: 'screen',
                  }}
                />
              </div>

              {/* Project Info */}
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h3 className="text-xl text-white group-hover:text-white/80 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/40 mt-1">
                    {project.category}
                  </p>
                </div>
                <span className="text-xs text-white/30 font-mono">
                  {project.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
