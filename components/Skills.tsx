import React from 'react';
import { Cpu, Terminal, Layers, Globe, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const sortedSkills = [...SKILLS].sort((a, b) => b.level - a.level);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="skills" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-4xl md:text-7xl font-bold text-white mb-8">
            Technical <span className="text-emerald-500 italic font-serif">Arsenal</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            transition={{ duration: 0.8 }}
            className="h-1 bg-emerald-500 rounded-full"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Skill Bars */}
          <div className="lg:col-span-7 space-y-12">
            <h3 className="text-2xl font-bold text-white mb-12 flex items-center gap-5">
              <Terminal className="text-emerald-500 w-6 h-6" />
              Core Proficiency
            </h3>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-10"
            >
              {sortedSkills.slice(0, 8).map((skill) => (
                <motion.div key={skill.name} variants={itemVariants} className="group">
                  <div className="flex justify-between mb-4 items-end">
                    <span className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] group-hover:text-emerald-400 transition-colors">{skill.name}</span>
                    <span className="text-emerald-500 font-mono text-sm font-black">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Tech Stack Cloud */}
          <div className="lg:col-span-1 border-white/5 lg:border-l hidden lg:block" />

          <div className="lg:col-span-4 flex flex-col gap-10">
            <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-5">
              <Layers className="text-emerald-400 w-6 h-6" />
              Ecosystem
            </h3>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="ultra-glass p-8 rounded-[2.5rem] border-white/10"
            >
              <div className="flex flex-wrap gap-3">
                {SKILLS.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(16,185,129,0.1)', color: '#fff' }}
                    className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 text-xs font-mono transition-all cursor-default"
                  >
                    {skill.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="p-10 rounded-[2.5rem] bg-emerald-500/5 border border-emerald-500/10 relative overflow-hidden group"
            >
              <div className="absolute -top-4 -right-4 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Code2 className="w-24 h-24 text-emerald-500" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">Continuous Evolution</h4>
              <p className="text-slate-500 leading-relaxed text-sm">
                Engineering for the <span className="text-white">next epoch</span>. I maintain a high-frequency learning loop to integrate bleeding-edge paradigms into production-ready architectures.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
