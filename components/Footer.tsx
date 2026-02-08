
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2 text-center md:text-left">
          <p className="text-white font-bold text-xl">Bibiaisha M S</p>
          <p className="text-gray-500 text-sm tracking-wide mono">FULL-STACK JAVA DEVELOPER &copy; {new Date().getFullYear()}</p>
        </div>

        <div className="flex gap-8">
          <a href={SOCIAL_LINKS.github} target="_blank" className="text-gray-400 hover:text-white transition-colors">GitHub</a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" className="text-gray-400 hover:text-cyan-400 transition-colors">LinkedIn</a>
          <a href={SOCIAL_LINKS.instagram} target="_blank" className="text-gray-400 hover:text-pink-400 transition-colors">Instagram</a>
        </div>

        <p className="text-gray-500 text-sm italic">
          Built with React & Passion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
