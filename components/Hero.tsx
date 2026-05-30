import React, { Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import Centerpiece3D from './Centerpiece3D';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Centerpiece Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#10b981" />
          <Suspense fallback={null}>
            <Centerpiece3D />
          </Suspense>
        </Canvas>
      </div>

      {/* Floating Badge - Relocated to avoid Navbar conflict */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute top-40 right-10 lg:right-20 hidden md:block z-20"
      >
        <div className="ultra-glass border border-emerald-500/30 rounded-full pl-3 pr-5 py-2 flex items-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-mono font-black text-white uppercase tracking-[0.2em]">Available for Ventures</span>
        </div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Entrance animations for text */}
        <div className="overflow-hidden mb-4">
          <motion.span
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            className="block text-emerald-500 font-mono text-sm sm:text-lg tracking-[0.8em] uppercase font-bold"
          >
            Digital Architect // Full-Stack
          </motion.span>
        </div>

        <motion.h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[12rem] font-bold tracking-tighter mb-10 leading-none">
          <motion.span
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.33, 1, 0.68, 1], delay: 0.2 }}
            className="block text-white"
          >
            NH Prince
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1], delay: 0.4 }}
            className="block italic font-serif text-emerald-500 -mt-4"
          >
            Pradhan
          </motion.span>
        </motion.h1>

        {/* Interactive Roles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mb-14"
        >
          {['Full-Stack Developer', 'Python & C Expert', 'System Architect'].map((role, i) => (
            <motion.span
              key={role}
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
              className="font-mono text-xs sm:text-sm text-slate-300 ultra-glass border border-white/10 px-6 py-2 rounded-2xl cursor-default transition-colors"
            >
              {role}
            </motion.span>
          ))}
        </motion.div>

        {/* Refined Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="max-w-3xl text-xl sm:text-2xl text-slate-400 leading-relaxed mb-16 px-4"
        >
          Engineering <span className="text-white italic underline decoration-emerald-500/50 underline-offset-8">sophisticated digital ecosystems</span> with a focus on
          <span className="text-white font-black"> extreme performance </span>
          and
          <span className="text-white font-black"> architectural elegance.</span>
        </motion.p>

        {/* Activated CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.33, 1, 0.68, 1] }}
          className="flex flex-col sm:flex-row gap-8 w-full sm:w-auto"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(16,185,129,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="btn-emerald group h-20 px-12 flex items-center justify-center gap-4 text-xl rounded-2xl overflow-hidden relative"
          >
            <span className="relative z-10 flex items-center gap-3">
              Explore Projects
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
            whileTap={{ scale: 0.95 }}
            className="px-12 h-20 flex items-center justify-center text-xl font-bold text-white rounded-2xl border-2 border-white/10 hover:border-white/20 transition-all"
          >
            Let's Talk
          </motion.a>
        </motion.div>
      </div>

      {/* Static Background Glows */}
      <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[150px]"></div>
      </div>
    </section>
  );
};

export default Hero;
