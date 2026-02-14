import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const LandingPage = () => {
    const navigate = useNavigate();
    const { profile } = useAuth();

    const handleEnter = () => {
        if (profile) {
            navigate('/dream-wall');
        } else {
            navigate('/register');
        }
    };

    return (
        <div className="min-h-[90vh] flex flex-col items-center justify-center px-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 right-20 w-64 h-64 bg-gold-600/10 rounded-full blur-[100px] animate-pulse-slow"></div>
                <div className="absolute bottom-20 left-20 w-80 h-80 bg-night-800/50 rounded-full blur-[100px] animate-float"></div>

                {/* Stars */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0.2, 0.8, 0.2] }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            delay: Math.random() * 5
                        }}
                        className="absolute rounded-full bg-gold-300"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${Math.random() * 2 + 1}px`,
                            height: `${Math.random() * 2 + 1}px`,
                            boxShadow: `0 0 ${Math.random() * 4 + 2}px var(--color-gold-400)`
                        }}
                    />
                ))}
            </div>

            <motion.div
                key="landing"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-center max-w-3xl z-10"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gold-300 text-xs tracking-widest uppercase mb-8 backdrop-blur-md">
                    <Sparkles size={12} />
                    <span>The Night Connects the Past</span>
                </div>

                <motion.h1
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="text-6xl md:text-8xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-starlight-100 via-starlight-200 to-gold-200 text-glow mb-8 leading-tight"
                >
                    Drift into the <br />
                    <motion.span
                        animate={{ opacity: [0.8, 1, 0.8], scale: [0.98, 1.02, 0.98] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="italic font-serif text-gold-300/90 inline-block"
                    >
                        Unknown
                    </motion.span>
                </motion.h1>

                <motion.p
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="text-lg md:text-xl text-starlight-200/60 font-light mb-12 max-w-2xl mx-auto leading-relaxed"
                >
                    A digital sanctuary for the sleepless. Connect with other wandering souls, explore forgotten artifacts, and leave your dreams on the wall.
                </motion.p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <button
                        onClick={handleEnter}
                        className="group relative px-8 py-3 bg-gold-400/10 hover:bg-gold-400/20 text-gold-300 border border-gold-400/30 rounded-full transition-all duration-300 flex items-center gap-3 backdrop-blur-sm"
                    >
                        <span className="font-display tracking-wide">Enter Sanctuary</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        <div className="absolute inset-0 rounded-full ring-2 ring-gold-400/20 group-hover:ring-gold-400/40 transition-all blur-sm opacity-50"></div>
                    </button>

                    <button onClick={() => navigate('/login')} className="px-8 py-3 text-starlight-200/50 hover:text-gold-300 transition-colors font-light tracking-wide text-sm">
                        Already have an account? Login
                    </button>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 2 }}
                className="absolute bottom-8 left-0 right-0 text-center text-starlight-200/20 text-xs font-mono"
            >
                EST. 2026 • NIGHT MODE ONLY
            </motion.div>

        </div>
    );
};

export default LandingPage;
