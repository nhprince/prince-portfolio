import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, ArrowRight, X, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowModal(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleDemoClick = (e: React.MouseEvent, link?: string) => {
    if (!link || link === '#') {
      e.preventDefault();
      setShowModal(true);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "circOut" } },
  };

  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-7xl font-bold text-white mb-8">
              Selected <span className="text-emerald-500 italic font-serif">Ventures</span>
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 100 }}
              transition={{ duration: 0.8 }}
              className="h-1 bg-emerald-500 rounded-full"
            />
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/nhprince"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 text-emerald-400 font-mono transition-all px-10 py-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.05)]"
          >
            <span className="text-sm font-bold tracking-[0.2em] uppercase">The Archive</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </motion.a>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-6 gap-8"
        >
          {PROJECTS.map((project, index) => {
            const isLarge = index === 0 || index === 3;
            return (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className={`group relative rounded-[3rem] overflow-hidden ultra-glass border border-white/5 hover:border-emerald-500/30 transition-all duration-500 ${isLarge ? 'md:col-span-4 h-[550px]' : 'md:col-span-2 h-[550px]'}`}
              >
                {/* Image Container */}
                <div className="absolute inset-0">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 1.5 }}
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale opacity-20 group-hover:opacity-40 group-hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
                </div>

                {/* Content Overlay */}
                <div className="relative h-full p-10 sm:p-14 flex flex-col justify-end z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="flex flex-col h-full justify-end"
                  >
                    <div className="flex flex-wrap gap-2 mb-6 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-4 py-1.5 text-[10px] font-mono font-bold tracking-tighter text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-4xl md:text-5xl font-black text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {project.title}
                    </h3>

                    <p className="text-slate-400 mb-10 text-lg leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      {project.description}
                    </p>

                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 delay-200">
                      <motion.a
                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(16,185,129,1)', color: '#030406' }}
                        whileTap={{ scale: 0.9 }}
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-5 rounded-2xl bg-white/5 border border-white/10 text-white transition-all shadow-xl"
                      >
                        <Github className="w-6 h-6" />
                      </motion.a>
                      <motion.a
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(16,185,129,1)', color: '#030406' }}
                        whileTap={{ scale: 0.95 }}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => handleDemoClick(e, project.link)}
                        className="flex-1 flex items-center justify-center gap-3 px-8 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-sm transition-all shadow-xl"
                      >
                        Launch Simulation
                        <ExternalLink className="w-5 h-5" />
                      </motion.a>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Demo Unavailable Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/90 backdrop-blur-2xl"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative ultra-glass p-12 rounded-[3.5rem] max-w-md w-full border border-white/20 shadow-[0_0_50px_rgba(16,185,129,0.1)]"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-[2rem] bg-emerald-500/10 flex items-center justify-center mb-10 border border-emerald-500/20">
                  <AlertCircle className="w-12 h-12 text-emerald-500" />
                </div>
                <h3 className="text-3xl font-black text-white mb-6">Access Restricted</h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-10">
                  This simulation environment is currently locked for external visitors. Please contact the architect for a live session.
                </p>
                <button
                  onClick={() => setShowModal(false)}
                  className="btn-emerald w-full py-5 rounded-[1.5rem] text-lg"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
