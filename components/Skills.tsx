
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const chartData = SKILLS.map(s => ({ name: s.name, level: s.level }));
  
  const COLORS = ['#22d3ee', '#818cf8', '#a78bfa', '#f472b6', '#4ade80'];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h3 className="text-cyan-400 mono font-medium tracking-widest uppercase mb-4">/ Expertise</h3>
        <h2 className="text-4xl md:text-5xl font-bold text-white">Skills & Competencies</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Animated Bar Progress Indicators */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white mb-8 border-l-4 border-cyan-500 pl-4">Technical Proficiency</h3>
          {SKILLS.map((skill, index) => (
            <div key={skill.name} className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-white font-medium">{skill.name}</span>
                <span className="text-gray-500 text-sm mono">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Radar Chart for Visualization */}
        <div className="h-[400px] w-full bg-white/5 rounded-3xl p-4 border border-white/10">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
              <PolarGrid stroke="#333" />
              <PolarAngleAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Radar
                name="Proficiency"
                dataKey="level"
                stroke="#22d3ee"
                fill="#22d3ee"
                fillOpacity={0.4}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                itemStyle={{ color: '#22d3ee' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
        {['Backend', 'Web', 'Database', 'Core CS'].map((cat) => (
          <div key={cat} className="p-6 bg-white/5 border border-white/10 rounded-2xl text-center group hover:border-cyan-500/50 transition-colors">
            <h4 className="text-white font-bold text-lg mb-2">{cat}</h4>
            <p className="text-gray-500 text-sm">Specialization in {cat} architecture and patterns.</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
