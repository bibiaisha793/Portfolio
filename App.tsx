
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumePrint from './components/ResumePrint';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-cyan-500/30 selection:text-cyan-400">
      <Navbar scrolled={scrolled} />
      
      <main className="print:hidden">
        <section id="home" className="scroll-mt-0">
          <Hero />
        </section>
        
        <section id="about" className="py-20 px-6 scroll-mt-20">
          <About />
        </section>
        
        <section id="skills" className="py-20 px-6 bg-[#080808] scroll-mt-20">
          <Skills />
        </section>
        
        <section id="projects" className="py-20 px-6 scroll-mt-20">
          <Projects />
        </section>
        
        <section id="education" className="py-20 px-6 bg-[#080808] scroll-mt-20">
          <Education />
        </section>
        
        <section id="contact" className="py-20 px-6 scroll-mt-20">
          <Contact />
        </section>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>

      {/* 
          Professional resume for print media only.
          Users can still manually print the page (Ctrl+P) to get a clean PDF.
      */}
      <div className="hidden print:block">
        <ResumePrint />
      </div>
    </div>
  );
};

export default App;
