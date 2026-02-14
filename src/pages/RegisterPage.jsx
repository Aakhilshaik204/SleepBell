import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { ArrowRight, Mail, User, Upload } from 'lucide-react';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        avatar: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, avatar: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const user = await api.register(formData);
            login(user);
            navigate('/dream-wall');
        } catch (err) {
            setError(err.message || 'Failed to enter. This soul name is taken.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-night-950 text-starlight-100 selection:bg-gold-500/30">
            {/* Cosmic Background - Gold/Black */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(20,15,5,0.4),rgba(0,0,0,1))]" />
                <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-gold-600/5 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-amber-700/5 rounded-full blur-[100px] animate-float" />

                {/* Twinkling Stars - Gold */}
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0.1, 0.7, 0.1], scale: [0.8, 1.2, 0.8] }}
                        transition={{ duration: Math.random() * 4 + 2, repeat: Infinity, delay: Math.random() * 5 }}
                        className="absolute rounded-full bg-gold-200"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${Math.random() * 2 + 1}px`,
                            height: `${Math.random() * 2 + 1}px`,
                        }}
                    />
                ))}
            </div>

            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 z-10">
                {/* Left Side: Art & Welcome */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hidden lg:flex flex-col justify-center relative"
                >
                    <div className="absolute top-0 left-0 -z-10">
                        {/* Abstract background shape instead of icon */}
                        <div className="w-64 h-64 border border-gold-500/10 rounded-full absolute -top-20 -left-20 animate-spin-slower" />
                        <div className="w-48 h-48 border border-gold-500/20 rounded-full absolute top-10 -left-10" />
                    </div>

                    <h1 className="text-6xl font-display font-bold leading-tight mb-6">
                        Weave Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-amber-500">Legend</span>
                    </h1>
                    <p className="text-xl text-starlight-200/60 font-light max-w-md leading-relaxed">
                        In the realm of SleepBell, your identity is your anchor. Forge it with care, for it will echo through the dreams of others.
                    </p>

                    <div className="mt-12 flex items-center gap-4 text-sm text-starlight-200/40 font-mono">
                        <div className="w-12 h-[1px] bg-gold-500/30"></div>
                        <span>JOINING THE CONSTELLATION</span>
                    </div>
                </motion.div>

                {/* Right Side: The Forge (Form) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    {/* Glass Container - Minimalist */}
                    <div className="backdrop-blur-xl bg-white/[0.02] border border-gold-500/10 p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden group">
                        {/* Glow Effects inside card */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-[80px] -mr-32 -mt-32 transition-opacity group-hover:opacity-100 opacity-50"></div>

                        <h2 className="text-2xl font-display font-bold text-starlight-100 mb-8 text-center lg:text-left">Begin Journey</h2>

                        {error && (
                            <div className="mb-6 p-4 bg-red-500/10 border-l-2 border-red-500 text-red-200 text-sm">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Avatar - The Core */}
                            <div className="flex justify-center lg:justify-start">
                                <div className="relative group/avatar cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                                    <div className="w-24 h-24 rounded-full border border-gold-500/30 bg-night-900 flex items-center justify-center overflow-hidden transition-all duration-500 group-hover/avatar:border-gold-500/80 group-hover/avatar:shadow-[0_0_30px_rgba(255,215,0,0.15)]">
                                        {formData.avatar ? (
                                            <img src={formData.avatar} alt="Soul" className="w-full h-full object-cover" />
                                        ) : (
                                            <Upload className="text-starlight-200/30 group-hover/avatar:text-gold-300 transition-colors" size={24} />
                                        )}
                                    </div>
                                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-night-950 px-3 py-1 rounded-full border border-gold-500/20 text-[10px] text-gold-300 uppercase tracking-widest font-bold opacity-0 group-hover/avatar:opacity-100 transition-all transform translate-y-2 group-hover/avatar:translate-y-0">
                                        Upload
                                    </div>
                                    <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                                </div>
                            </div>

                            <div className="space-y-6">
                                {/* Simple Line Inputs */}
                                <div className="group/input relative">
                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleInputChange}
                                        className="peer w-full bg-transparent border-b border-white/10 py-3 text-lg text-starlight-100 placeholder-transparent focus:border-gold-500 focus:outline-none transition-all"
                                        placeholder="Night Name"
                                        required
                                    />
                                    <label className="absolute left-0 -top-3.5 text-xs text-gold-500/80 uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-starlight-200/40 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-gold-500">
                                        Night Name
                                    </label>
                                    <User className="absolute right-0 top-3 text-starlight-200/10 peer-focus:text-gold-500/50 transition-colors" size={20} />
                                </div>

                                <div className="group/input relative">
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="peer w-full bg-transparent border-b border-white/10 py-3 text-lg text-starlight-100 placeholder-transparent focus:border-gold-500 focus:outline-none transition-all"
                                        placeholder="Soul Address"
                                        required
                                    />
                                    <label className="absolute left-0 -top-3.5 text-xs text-gold-500/80 uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-starlight-200/40 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-gold-500">
                                        Soul Address
                                    </label>
                                    <Mail className="absolute right-0 top-3 text-starlight-200/10 peer-focus:text-gold-500/50 transition-colors" size={20} />
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 bg-starlight-100 text-night-950 font-bold text-lg rounded-xl hover:bg-gold-400 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] flex items-center justify-center gap-3 group/btn relative overflow-hidden"
                                >
                                    <span className="relative z-10">{loading ? 'Forging...' : 'Enter Sanctuary'}</span>
                                    {!loading && <ArrowRight size={20} className="relative z-10 group-hover/btn:translate-x-1 transition-transform" />}
                                    <div className="absolute inset-0 bg-gradient-to-r from-gold-300 to-amber-400 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                                </button>
                            </div>
                        </form>

                        <div className="mt-8 text-center lg:text-left">
                            <p className="text-starlight-200/40 text-sm">
                                Already wandering?{' '}
                                <Link to="/login" className="text-starlight-100 hover:text-gold-300 transition-colors border-b border-white/20 hover:border-gold-300 pb-0.5">
                                    Return to the void
                                </Link>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default RegisterPage;
