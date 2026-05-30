import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('./contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
      setErrorMessage('Could not connect to the server. Please check your internet or try again later.');
    }
  };

  return (
    <footer id="contact" className="relative pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-7xl font-bold text-white mb-10">
              Initiate <span className="text-emerald-500 italic font-serif">Contact</span>
            </h2>
            <p className="text-slate-400 mb-16 max-w-md text-xl leading-relaxed">
              Have a visionary project or architectural challenge? I'm ready to collaborate on the <span className="text-white italic font-serif">next ecosystem</span>.
            </p>

            <div className="space-y-12">
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center gap-8 group"
              >
                <div className="w-20 h-20 rounded-[2rem] ultra-glass border border-white/10 flex items-center justify-center group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10 transition-all duration-500">
                  <Mail className="w-8 h-8 text-emerald-500" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-2 font-bold">Direct Line</span>
                  <a href="mailto:contact@nhprince.dpdns.org" className="text-2xl text-white font-black hover:text-emerald-400 transition-colors tracking-tighter">
                    contact@nhprince.dpdns.org
                  </a>
                </div>
              </motion.div>

              <div className="flex gap-6 pt-4">
                {[
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/nh-prince-prodhan-a1b46a399/', label: 'LinkedIn' },
                  { icon: Github, href: 'https://github.com/nhprince', label: 'GitHub' }
                ].map((social, i) => (
                  <motion.a
                    key={social.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    whileHover={{ y: -5, scale: 1.1 }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-16 h-16 rounded-2xl ultra-glass border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-emerald-500/40 transition-all duration-300"
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="ultra-glass p-10 sm:p-16 rounded-[4rem] border-white/10 shadow-2xl relative"
          >
            <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label htmlFor="name" className="block text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold ml-2">Identify</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-background/50 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-4">
                  <label htmlFor="email" className="block text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold ml-2">Endpoint</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-background/50 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <label htmlFor="message" className="block text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold ml-2">Brief</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-background/50 border border-white/10 rounded-[2rem] px-6 py-5 text-white placeholder-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all resize-none"
                  placeholder="Tell me about your vision..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className={`w-full py-6 rounded-2xl font-black text-lg tracking-widest uppercase flex items-center justify-center gap-4 transition-all duration-500 ${status === 'success' ? 'bg-emerald-500 text-background' :
                  status === 'error' ? 'bg-red-500 text-white' : 'btn-emerald'
                  }`}
              >
                {status === 'loading' ? (
                  <div className="w-6 h-6 border-4 border-background/20 border-t-background rounded-full animate-spin"></div>
                ) : status === 'success' ? (
                  <span>Transmission Confirmed</span>
                ) : (
                  <>
                    <span>Submit Request</span>
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </motion.button>

              <AnimatePresence>
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-400 text-sm text-center font-bold"
                  >
                    {errorMessage}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] uppercase tracking-[0.5em] font-mono text-slate-500"
        >
          <p>© {new Date().getFullYear()} NH Prince Pradhan <span className="text-emerald-500/40 mx-2">//</span> All Rights Reserved.</p>
          <div className="flex gap-10">
            <span className="hover:text-emerald-500 transition-colors cursor-default">Designed for the Future</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Contact;
