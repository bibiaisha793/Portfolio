
import React from 'react';
import { GraduationCap, Award, Code, Users, CheckCircle2 } from 'lucide-react';

const Education: React.FC = () => {
  const highlights = [
    { icon: <Award className="text-cyan-400" />, title: "HackerRank Problem Solving", desc: "Recognized for high-proficiency in Java and algorithms." },
    { icon: <Code className="text-violet-400" />, title: "Bug Hunter", desc: "Passionate about code optimization and finding complex logic errors." },
    { icon: <CheckCircle2 className="text-teal-400" />, title: "Academic Distinction", desc: "Maintained consistent high performance across all academic tiers." },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          <div className="space-y-4">
             <h3 className="text-cyan-400 mono font-medium tracking-widest uppercase">/ Learning Path</h3>
             <h2 className="text-4xl font-bold text-white">Education & Credentials</h2>
          </div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:left-8 before:w-px before:bg-white/10">
            {/* BE */}
            <div className="relative pl-20 group">
              <div className="absolute left-6 top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-[#080808] z-10 group-hover:scale-150 transition-transform"></div>
              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-cyan-500/30 transition-colors">
                <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-2">
                  <div>
                    <h4 className="text-xl font-bold text-white">Bachelor of Engineering (B.E)</h4>
                    <p className="text-cyan-400 font-medium italic">Computer Science & Engineering</p>
                    <p className="text-gray-400 text-sm">VTU Belgaum @ UBDT Davanagere</p>
                  </div>
                  <span className="px-4 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm font-bold">YOP: 2025</span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1 text-white font-bold"><GraduationCap size={16}/> CGPA: 8.48</span>
                  <span className="flex items-center gap-1"><CheckCircle2 size={16}/> Aggregate: 80.55%</span>
                  <span className="text-violet-400 font-medium">First class with distinction</span>
                </div>
              </div>
            </div>

            {/* PUC */}
            <div className="relative pl-20 group">
              <div className="absolute left-6 top-0 w-4 h-4 rounded-full bg-violet-500 border-4 border-[#080808] z-10 group-hover:scale-150 transition-transform"></div>
              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-violet-500/30 transition-colors">
                <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-2">
                  <div>
                    <h4 className="text-xl font-bold text-white">Pre-University Course (PUC)</h4>
                    <p className="text-violet-400 font-medium">Saint Pauls P U College, Davanagere</p>
                  </div>
                </div>
                <p className="text-gray-400 mb-2">Achieved outstanding results in science stream.</p>
                <div className="flex items-center gap-2 text-sm text-cyan-400 font-bold">
                  <CheckCircle2 size={16}/> Percentage: 97.17% (Distinction)
                </div>
              </div>
            </div>

            {/* SSLC */}
            <div className="relative pl-20 group">
              <div className="absolute left-6 top-0 w-4 h-4 rounded-full bg-teal-500 border-4 border-[#080808] z-10 group-hover:scale-150 transition-transform"></div>
              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-teal-500/30 transition-colors">
                <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-2">
                  <div>
                    <h4 className="text-xl font-bold text-white">Secondary School Leaving Certificate (SSLC)</h4>
                    <p className="text-teal-400 font-medium">Karnataka Public School, Bilichod</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-cyan-400 font-bold">
                  <CheckCircle2 size={16}/> Percentage: 95.04% (Distinction)
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-xl font-bold text-white">Professional Objective</h3>
          <div className="p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-2xl">
            <p className="text-gray-400 leading-relaxed italic text-sm">
              "To actively contribute to the development and growth of the organization where my analytical, technical skills and practical experience could be fully utilized..."
            </p>
          </div>
          <h3 className="text-xl font-bold text-white pt-4">Skills Highlight</h3>
          <div className="space-y-6">
            {highlights.map((h, i) => (
              <div key={i} className="flex gap-4 p-6 bg-[#0a0a0a] border border-white/10 rounded-2xl group hover:bg-white/5 transition-colors">
                <div className="mt-1">{h.icon}</div>
                <div>
                  <h4 className="font-bold text-white group-hover:text-cyan-400 transition-colors">{h.title}</h4>
                  <p className="text-sm text-gray-500">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
