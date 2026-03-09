import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [emailHovered, setEmailHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background text parallax
      gsap.fromTo('.footer-bg-text',
        { y: 200 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 1,
          },
        }
      );

      // Contact info reveal
      gsap.fromTo('.contact-info',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Social links
      gsap.fromTo('.social-link',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.social-links',
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const socialLinks = [
    { name: 'Instagram', url: '#' },
    { name: 'Behance', url: '#' },
    { name: 'Vimeo', url: '#' },
    { name: 'LinkedIn', url: '#' },
  ];

  return (
    <footer 
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
    >
      {/* Background Text */}
      <div className="footer-bg-text absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-display text-[25vw] font-bold text-white/[0.02] whitespace-nowrap">
          SWIMMING
        </span>
      </div>

      {/* Vignette Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-8 md:px-16 py-24">
        {/* Contact Header */}
        <div className="contact-info mb-16">
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase block mb-4">
            Get In Touch
          </span>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-white mb-8">
            联系我们
          </h2>
          <p className="text-lg text-white/50 max-w-xl">
            这是一个刚刚启程的游泳池。水已满蓄，光影摇曳。
            我们邀请同样相信创意需要流动、品牌需要惊奇的你，一同潜入。
          </p>
        </div>

        {/* Contact Details */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          {/* Email */}
          <div>
            <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase block mb-4">
              Email
            </span>
            <a 
              href="mailto:hello@swimmingstudio.com"
              className="group inline-flex items-center gap-2"
              onMouseEnter={() => setEmailHovered(true)}
              onMouseLeave={() => setEmailHovered(false)}
            >
              <Mail className="w-5 h-5 text-white/40 group-hover:text-white/60 transition-colors" />
              <span className={`text-2xl md:text-3xl text-white relative ${emailHovered ? 'glitch' : ''}`}>
                hello@swimmingstudio.com
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-500" />
              </span>
            </a>
          </div>

          {/* Address */}
          <div>
            <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase block mb-4">
              Location
            </span>
            <div className="flex items-start gap-2">
              <MapPin className="w-5 h-5 text-white/40 mt-1" />
              <p className="text-xl text-white/70">
                上海市静安区
                <br />
                南京西路1266号
              </p>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="social-links flex flex-wrap gap-6 mb-24">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              className="social-link group flex items-center gap-2 text-white/50 hover:text-white transition-colors"
            >
              <span className="text-sm">{link.name}</span>
              <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transform translate-x-[-5px] translate-y-[5px] group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
            </a>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-white/10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Swimming Studio" 
              className="h-6 w-auto opacity-60"
            />
          </div>

          {/* Copyright */}
          <p className="text-xs text-white/30">
            © 2024 Swimming Studio. All rights reserved.
          </p>

          {/* Tagline */}
          <p className="text-xs text-white/30 tracking-wider">
            Some water in mind, some wonders in making.
          </p>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </footer>
  );
};

export default Footer;
