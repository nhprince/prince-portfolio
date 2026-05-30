import React from 'react';
import { User, Cpu, Code, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Text Content - Bento Style */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="ultra-glass p-10 sm:p-14 rounded-[3rem] border-white/10 ring-1 ring-white/5">
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold text-white mb-10 flex items-center gap-5"
              >
                <div className="p-3.5 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                  <User className="text-emerald-500 w-8 h-8" />
                </div>
                Strategic <span className="text-emerald-500 italic font-serif">Narrative</span>
              </motion.h2>

              <div className="space-y-6 text-lg leading-relaxed text-slate-400">
                <p>
                  I am <span className="text-white font-semibold">NH Prince Pradhan</span>, a System Architect and Full-Stack Engineer focused on building high-integrity digital products.
                </p>
                <p>
                  My methodology is rooted in <span className="text-emerald-400 italic font-serif">architectural permanence</span>. I don't just write code; I design ecosystems that are inherently scalable, secure, and performant. Whether it's a high-concurrency backend or a zero-latency interface, I ensure every byte is optimized.
                </p>
              </div>

              <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Cpu, label: 'Systems Architecture', desc: 'Enterprise Scalability', color: 'text-emerald-500' },
                  { icon: ShieldCheck, label: 'Data Security', desc: 'Zero-Trust Patterns', color: 'text-emerald-400' },
                  { icon: Code, label: 'Clean Code', desc: 'Atomic Design Principles', color: 'text-emerald-600' },
                  { icon: Zap, label: 'Performance', desc: 'Millisecond Optimization', color: 'text-emerald-300' }
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/20 transition-all group"
                  >
                    <div className={`p-4 rounded-xl bg-background/40 group-hover:scale-110 transition-transform ${item.color}`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="block text-white font-bold text-sm">{item.label}</span>
                      <span className="text-xs text-slate-500 uppercase tracking-widest">{item.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 h-full flex items-center justify-center lg:justify-end"
          >
            <div className="relative group perspective-1000">
              {/* Floating Decoration */}
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-10 border border-emerald-500/10 rounded-full opacity-30 blur-sm"
              />
              <motion.div
                animate={{ rotate: -360, scale: [1, 1.05, 1] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-6 border border-white/5 rounded-full"
              />

              <motion.div
                whileHover={{ rotateY: 10, rotateX: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[500px] rounded-[4rem] overflow-hidden ultra-glass border-2 border-white/10 group-hover:border-emerald-500/40 transition-all duration-700 shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
              >
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.2 }}
                  src="/me.jpeg"
                  alt="NH Prince Pradhan"
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80"></div>

                {/* Internal Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-tr from-emerald-500/10 to-transparent transition-opacity duration-1000"></div>
              </motion.div>

              {/* Stats Badge - Elevated */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10, scale: 1.1 }}
                className="absolute -bottom-8 -left-8 ultra-glass px-10 py-6 rounded-[2.5rem] border border-emerald-500/20 shadow-[0_20px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(16,185,129,0.1)] z-20"
              >
                <span className="block text-4xl font-black text-white tracking-tighter">5+</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-emerald-400 font-black">Years Mastery</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
