
import React from 'react';
import { ExternalLink, Github, Code2 } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div className="space-y-2">
          <h3 className="text-cyan-400 mono font-medium tracking-widest uppercase">/ Portfolio</h3>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Featured Projects</h2>
        </div>
        <a href="https://github.com/bibiaisha793" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 underline underline-offset-8">
          See all on GitHub <ExternalLink size={16} />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {PROJECTS.map((project) => (
          <div 
            key={project.id} 
            className="group relative bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden hover:border-cyan-500/30 transition-all duration-500 flex flex-col"
          >
            {/* Project Image Container */}
            <div className="aspect-video w-full bg-[#111] border-b border-white/5 relative overflow-hidden">
               <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
               />
               
               {/* Visual fallback if image fails or for stylistic reasons */}
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity">
                  <Code2 size={120} className="text-white" />
               </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-6">
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 bg-white text-black rounded-full hover:bg-cyan-400 transition-colors shadow-2xl flex items-center gap-2 font-bold"
                >
                  <Github size={20} /> View Code
                </a>
              </div>
            </div>

            <div className="p-8 space-y-4 flex-grow">
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] text-cyan-400 mono font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
