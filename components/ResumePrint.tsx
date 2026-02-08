
import React from 'react';
import { SOCIAL_LINKS, RESUME_DATA } from '../constants';

const ResumePrint: React.FC = () => {
  return (
    <div 
      className="bg-white text-black p-[15mm] w-[210mm] mx-auto font-serif leading-tight"
      style={{ 
        boxSizing: 'border-box',
        height: '297mm', // Strict A4 height
        overflow: 'hidden' // Prevent any overflow creating a second page
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h1 className="text-xl font-bold">Bibiaisha M S</h1>
        </div>
        <div className="text-right text-[11px]">
          <p><strong>Contact:</strong> {SOCIAL_LINKS.phoneDisplay}</p>
          <p><strong>Email:</strong> bbibiaishams@gmail.com</p>
        </div>
      </div>

      <div className="h-[1.5px] bg-black w-full mb-5"></div>

      {/* Professional Objective */}
      <section className="mb-5">
        <h2 className="bg-slate-600 text-white px-2 py-0.5 uppercase text-[12px] font-bold mb-2">PROFESSIONAL OBJECTIVE</h2>
        <p className="text-[12px] text-justify leading-snug">
          {RESUME_DATA.objective}
        </p>
      </section>

      {/* Skills and Exposures */}
      <section className="mb-5">
        <h2 className="bg-slate-600 text-white px-2 py-0.5 uppercase text-[12px] font-bold mb-2">Skills and Exposures in</h2>
        <ul className="list-none text-[12px] space-y-0.5">
          <li>❖ Programming Languages: Java and JavaScript.</li>
          <li>❖ Web Development: HTML, CSS and JavaScript.</li>
          <li>❖ Database Management: MySQL</li>
          <li>❖ Frameworks and Tools: Spring Boot</li>
          <li>❖ Object-Oriented Programming (OOPs Concepts).</li>
          <li>❖ Debugging, Testing and Code Optimization.</li>
          <li>❖ Developed full-stack web applications using Java Spring Boot and MySQL.</li>
          <li>❖ Worked on real-time projects involving CRUD operations and authentication.</li>
          <li>❖ Data Structures and Algorithms (DSA).</li>
          <li>❖ Problem-Solving ability using platform like HackerRank.</li>
          <li>❖ Good communication and team collaboration skills.</li>
          <li>❖ Quick learner with adaptability to new technologies.</li>
        </ul>
      </section>

      {/* Educational Credentials */}
      <section className="mb-5">
        <h2 className="bg-slate-600 text-white px-2 py-0.5 uppercase text-[12px] font-bold mb-2">Educational Credentials:</h2>
        <ul className="list-disc pl-5 text-[12px] space-y-1">
          {RESUME_DATA.education.map((edu, idx) => (
            <li key={idx} className="leading-snug">
              <strong>{edu.degree}</strong> at {edu.institution} with <strong>{edu.score}</strong>, {edu.location}.
            </li>
          ))}
        </ul>
      </section>

      {/* Personal Information */}
      <section className="mb-5">
        <h2 className="bg-slate-600 text-white px-2 py-0.5 uppercase text-[12px] font-bold mb-2">Personal Information:</h2>
        <div className="grid grid-cols-1 gap-0.5 text-[12px] pl-5">
          <p>• <strong>Date of birth:</strong> {RESUME_DATA.personal.dob}</p>
          <p>• <strong>Father name:</strong> {RESUME_DATA.personal.father}</p>
          <p>• <strong>Mother name:</strong> {RESUME_DATA.personal.mother}</p>
          <p>• <strong>Marital status:</strong> {RESUME_DATA.personal.maritalStatus}</p>
          <p>• <strong>Gender:</strong> {RESUME_DATA.personal.gender}</p>
          <p>• <strong>Languages known:</strong> {RESUME_DATA.personal.languages.join(', ')}.</p>
          <p>• <strong>Nationality:</strong> {RESUME_DATA.personal.nationality}.</p>
        </div>
      </section>

      {/* Declaration */}
      <section className="mt-6 border-t border-slate-300 pt-3">
        <h2 className="font-bold underline text-[12px] mb-3">Declaration:</h2>
        <p className="text-[12px] mb-8">I hereby declare that the above furnished details are true to the best of my knowledge.</p>
        <div className="flex justify-between items-end text-[12px]">
          <div>[Bibiaisha M S]</div>
          <div>Date</div>
        </div>
      </section>
    </div>
  );
};

export default ResumePrint;
