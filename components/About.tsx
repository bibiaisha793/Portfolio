
import React from 'react';
import { Terminal, Code2, Database, Layers } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        <div className="w-full md:w-1/2">
          <div className="relative group aspect-square flex items-center justify-center">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-full h-full bg-[#0a0a0a] border border-white/10 rounded-3xl flex items-center justify-center overflow-hidden">
               {/* Decorative Graphic instead of a second profile image */}
               <div className="relative w-full h-full p-12 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <Terminal className="text-cyan-500 w-12 h-12" />
                    <Code2 className="text-violet-500 w-16 h-16 opacity-20" />
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-cyan-500/20 to-violet-500/20 border border-white/10 flex items-center justify-center text-6xl font-black text-white mb-4">
                      BM
                    </div>
                    <div className="text-center">
                      <p className="text-cyan-400 mono text-sm font-bold uppercase tracking-widest">Full-Stack Engineer</p>
                      <p className="text-gray-500 text-xs mt-1 italic">Crafting Scalable Java Systems</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <Database className="text-violet-500 w-12 h-12 opacity-40" />
                    <Layers className="text-cyan-500 w-14 h-14" />
                  </div>
               </div>
               <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 pointer-events-none"></div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 space-y-6">
          <div className="space-y-2">
            <h3 className="text-cyan-400 mono font-medium tracking-widest uppercase">/ About Me</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Engineering Solutions with Passion</h2>
          </div>
          
          <p className="text-gray-400 text-lg leading-relaxed">
            I am a Computer Science Engineer (Batch of 2025) with a relentless drive for building robust software architectures. My expertise lies in the Java ecosystem, specifically Spring Boot, paired with modern frontend frameworks to create end-to-end applications.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed">
            Beyond coding, I have a deep interest in data-driven systems and how AI can be leveraged to optimize business logic. I thrive in collaborative environments, constantly debugging and refining my craft to deliver startup-level performance.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-white/10">
            <div>
              <h4 className="text-3xl font-bold text-white mb-1">8.48</h4>
              <p className="text-sm text-gray-500 mono uppercase tracking-tight">Current CGPA</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-1">10+</h4>
              <p className="text-sm text-gray-500 mono uppercase tracking-tight">Major Projects</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-1">3+</h4>
              <p className="text-sm text-gray-500 mono uppercase tracking-tight">Coding Years</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
