
import React from 'react';
import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-cyan-400 mono font-medium tracking-widest uppercase">/ Connection</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Let's Collaborate</h2>
            <p className="text-gray-400 text-lg max-w-md">
              Whether you have a project in mind, a job opportunity, or just want to discuss the future of tech, I'm always open to talking.
            </p>
          </div>

          <div className="space-y-6">
            <a href={SOCIAL_LINKS.email} className="flex items-center gap-4 group">
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-cyan-500 group-hover:text-black transition-all">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase mono">Email</p>
                <p className="text-white font-bold">bbibiaishams@gmail.com</p>
              </div>
            </a>

            <a href={SOCIAL_LINKS.phone} className="flex items-center gap-4 group">
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-green-500 group-hover:text-black transition-all">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase mono">Phone</p>
                <p className="text-white font-bold">{SOCIAL_LINKS.phoneDisplay}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 group">
              <div className="p-4 bg-white/5 rounded-2xl">
                <MapPin size={24} className="text-gray-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase mono">Location</p>
                <p className="text-white font-bold">Davanagere, Karnataka, India</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <a href={SOCIAL_LINKS.github} target="_blank" className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
              <Github />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
              <Linkedin className="text-cyan-400" />
            </a>
          </div>
        </div>

        <form className="p-8 md:p-12 bg-white/5 border border-white/10 rounded-3xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 mono">Your Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                className="w-full px-6 py-4 bg-black border border-white/10 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 mono">Email Address</label>
              <input 
                type="email" 
                placeholder="john@example.com" 
                className="w-full px-6 py-4 bg-black border border-white/10 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400 mono">Subject</label>
            <input 
              type="text" 
              placeholder="Project Inquiry" 
              className="w-full px-6 py-4 bg-black border border-white/10 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400 mono">Message</label>
            <textarea 
              rows={4}
              placeholder="Hello, I would like to discuss..." 
              className="w-full px-6 py-4 bg-black border border-white/10 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors"
            />
          </div>
          <button className="w-full py-4 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20 active:scale-95">
            Send Message <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
