import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { ArrowRight, Mail } from 'lucide-react';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const user = await api.login(email);
            login(user); // Update auth context
            navigate('/dream-wall');
        } catch (err) {
            setError(err.message || "The stars don't recognize this soul.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-night-950 text-starlight-100 selection:bg-gold-500/30">
            {/* Cosmic Background - Deep & Clean */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(20,15,5,0.5),rgba(0,0,0,1))]" />
                {/* Subtle Ambient Glows */}
                <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[100px]" />
            </div>

            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 p-6 z-10 items-center">

                {/* Left Side: The Moon Gate (Visual) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="flex justify-center md:justify-end relative order-1"
                >
                    <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] flex items-center justify-center">
                        {/* Custom CSS Moon */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-gold-900/40 to-transparent blur-2xl"></div>

                        {/* The Orb */}
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-night-900 shadow-2xl flex items-center justify-center overflow-hidden border border-gold-500/10 group">
                            {/* Moon Texture/Crater Effect (CSS) */}
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,rgba(255,215,0,0.1),transparent)]"></div>
                            <div className="absolute top-10 right-10 w-20 h-20 rounded-full bg-black/40 blur-xl"></div>
                            <div className="absolute bottom-20 left-10 w-32 h-32 rounded-full bg-gold-900/10 blur-xl"></div>

                            {/* Text Content */}
                            <div className="relative z-10 text-center transform transition-transform duration-700 group-hover:scale-105">
                                <h1 className="text-5xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-starlight-100 to-gold-300 tracking-tighter mb-3 drop-shadow-lg">
                                    Return
                                </h1>
                                <div className="h-[1px] w-12 bg-gold-500/50 mx-auto mb-3"></div>
                                <span className="text-xs uppercase tracking-[0.3em] text-gold-200/60 font-medium">To The Void</span>
                            </div>

                            {/* Rotating Ring */}
                            <div className="absolute inset-4 rounded-full border border-gold-500/10 border-t-gold-400/30 animate-spin-slower"></div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Login Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="order-2 flex justify-center md:justify-start"
                >
                    <div className="w-full max-w-sm relative">
                        {/* Decorative Vertical Line */}
                        <div className="absolute -left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold-500/20 to-transparent hidden md:block"></div>

                        <div className="mb-8">
                            <h2 className="text-2xl font-light text-starlight-100">Welcome Back</h2>
                            <p className="text-starlight-200/40 text-sm mt-2">Enter your email to resume your journey.</p>
                        </div>

                        {error && (
                            <div className="mb-6 py-3 px-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-200 text-sm font-light">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="group relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="peer w-full bg-transparent border-b border-white/10 py-4 text-lg text-starlight-100 placeholder-transparent focus:border-gold-400 focus:outline-none transition-all"
                                    placeholder="Soul Address"
                                    required
                                />
                                <label className="absolute left-0 -top-3.5 text-xs text-gold-400/70 uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-starlight-200/30 peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-gold-400">
                                    Email Address
                                </label>
                                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-400 transition-all duration-500 peer-focus:w-full"></div>
                                <Mail className="absolute right-0 top-4 text-starlight-200/10 peer-focus:text-gold-400/50 transition-colors" size={20} />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold-500/30 text-starlight-100 font-medium tracking-wide rounded-xl transition-all duration-300 flex items-center justify-center gap-3 group/btn overflow-hidden relative"
                            >
                                <div className="absolute inset-0 bg-gold-500/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                                <span className="relative z-10">{loading ? 'Connecting...' : 'Enter SleepBell'}</span>
                                {!loading && <ArrowRight size={18} className="relative z-10 group-hover/btn:translate-x-1 transition-transform text-gold-300" />}
                            </button>
                        </form>

                        <div className="mt-10 pt-6 border-t border-white/5 flex justify-between items-center text-sm">
                            <span className="text-starlight-200/30">New wanderer?</span>
                            <Link to="/register" className="text-gold-300 hover:text-gold-200 transition-colors uppercase tracking-widest text-xs font-bold border-b border-gold-500/30 hover:border-gold-300 pb-1">
                                Create Account
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;
