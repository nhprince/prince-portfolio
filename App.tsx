import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Preloader from './components/Preloader';
import Scene3D from './components/Scene3D';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader key="preloader" />}
      </AnimatePresence>
      <Scene3D />
      <div className="noise-overlay"></div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen font-sans selection:bg-emerald-500/30 selection:text-emerald-400 overflow-x-hidden"
      >
        <Navbar />
        <main className="relative z-10" role="main">
          <Hero />
          <About />
          <Services />
          <Projects />
          <Skills />
        </main>
        <Contact />
      </motion.div>
      {/* SEO: Always render content visibly for crawlers */}
      <noscript>
        <div style={{ position: 'absolute', left: '-9999px' }}>
          <h1>NH Prince Pradhan | Full-Stack Developer</h1>
          <p>Full-stack developer based in Narayanganj, Dhaka, Bangladesh specializing in React, Node.js, Django, and modern web technologies.</p>
          <h2>About</h2>
          <p>Dedicated Full-Stack Developer engineering fast, secure, and intuitive digital experiences.</p>
          <h2>Services</h2>
          <p>Web Development, Software Development, Automation and Integrations, Game Development</p>
          <h2>Skills</h2>
          <p>Python, C, JavaScript, TypeScript, Django, React, Node.js, Flutter, HTML, CSS, Godot Engine</p>
          <h2>Contact</h2>
          <p>Email: contact@nhprince.dpdns.org</p>
        </div>
      </noscript>
    </>
  );
};

export default App;
