import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader: React.FC = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return prev + 1;
            });
        }, 20);
        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div
            exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030406]"
        >
            <div className="relative mb-8">
                {/* SVG Progress Ring */}
                <svg className="w-40 h-40 transform -rotate-90">
                    <circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-white/5"
                    />
                    <motion.circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                        strokeDasharray="440"
                        initial={{ strokeDashoffset: 440 }}
                        animate={{ strokeDashoffset: 440 - (440 * progress) / 100 }}
                        transition={{ duration: 0.1 }}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-mono text-4xl font-black text-white">{progress}%</span>
                </div>
            </div>

            <div className="overflow-hidden">
                <motion.div
                    initial={{ y: 50 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center gap-2"
                >
                    <h2 className="text-sm font-mono tracking-[0.5em] uppercase text-emerald-500 font-bold">
                        Initializing Architectural Core
                    </h2>
                    <div className="flex gap-2">
                        <span className="w-1 h-1 rounded-full bg-white/20 animate-bounce" style={{ animationDelay: '0s' }}></span>
                        <span className="w-1 h-1 rounded-full bg-white/20 animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                        <span className="w-1 h-1 rounded-full bg-white/20 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    </div>
                </motion.div>
            </div>

            {/* Background elements */}
            <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]"></div>
            </div>
        </motion.div>
    );
};

export default Preloader;
