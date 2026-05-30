import React from 'react';
import { Globe, Monitor, Bot, Gamepad2, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';

const iconMap: Record<string, React.ReactNode> = {
  'Globe': <Globe className="w-8 h-8" />,
  'Monitor': <Monitor className="w-8 h-8" />,
  'Bot': <Bot className="w-8 h-8" />,
  'Gamepad2': <Gamepad2 className="w-8 h-8" />,
};

const Services: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
            Technical <span className="text-emerald-500 italic font-serif">Solutions</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.8 }}
            className="h-1 bg-emerald-500 rounded-full"
          />
          <p className="mt-10 text-slate-400 max-w-3xl text-xl leading-relaxed">
            Engineering robust digital products with a focus on
            <span className="text-white font-medium"> extreme performance </span> and
            <span className="text-white font-medium italic font-serif"> tactical scalability</span>.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -15, boxShadow: '0 0 50px rgba(16,185,129,0.1)' }}
              className="ultra-glass p-12 group transition-all duration-500 rounded-[3rem] border-white/5 hover:border-emerald-500/40 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] -mr-16 -mt-16 group-hover:bg-emerald-500/10 transition-colors"></div>

              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="w-20 h-20 rounded-2xl bg-emerald-500/5 flex items-center justify-center text-emerald-500 mb-12 border border-emerald-500/10 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/30 transition-all duration-500"
              >
                {iconMap[service.icon] || <BrainCircuit className="w-10 h-10" />}
              </motion.div>

              <h3 className="text-3xl font-black text-white mb-6 group-hover:text-emerald-400 transition-colors leading-tight">
                {service.title}
              </h3>

              <p className="text-slate-400 text-lg leading-relaxed group-hover:text-slate-200 transition-colors">
                {service.description}
              </p>

              <div className="mt-10 h-1 w-0 bg-emerald-500 group-hover:w-full transition-all duration-700"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
