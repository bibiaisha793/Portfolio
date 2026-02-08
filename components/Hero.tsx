
import React from 'react';
import { Github, Linkedin, Mail, ArrowRight, Phone, Cpu } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Hero: React.FC = () => {
  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[128px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="max-w-4xl mx-auto px-6 text-center z-10 space-y-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-400 mono text-xs font-bold uppercase tracking-widest animate-bounce">
            <Cpu size={14} /> Available for Opportunities
          </div>
          
          <div className="space-y-4">
            <h2 className="mono text-gray-400 text-lg md:text-xl font-medium tracking-tight">
              Software Engineer & Java Architect
            </h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-tight tracking-tighter">
              Bibiaisha <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 bg-clip-text text-transparent">
                M S
              </span>
            </h1>
          </div>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed text-lg md:text-xl">
            I specialize in crafting high-performance full-stack systems using Java and Spring Boot. 
            Transforming complex logic into scalable, user-centric digital experiences.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <button 
              onClick={scrollToProjects}
              className="px-10 py-5 bg-white text-black font-black rounded-full flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-white/10"
            >
              Explore Projects <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 pt-12">
          <div className="flex items-center gap-8">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-all hover:scale-125">
              <Github size={28} />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 transition-all hover:scale-125">
              <Linkedin size={28} />
            </a>
            <a href={SOCIAL_LINKS.email} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-400 transition-all hover:scale-125">
              <Mail size={28} />
            </a>
            <a href={SOCIAL_LINKS.phone} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-green-400 transition-all hover:scale-125">
              <Phone size={28} />
            </a>
          </div>
          <div className="h-24 w-px bg-gradient-to-b from-transparent via-white/20 to-cyan-500 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
