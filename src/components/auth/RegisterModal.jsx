import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Upload, Sparkles, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const RegisterModal = ({ isOpen, onClose }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        avatar: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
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
        setIsSubmitting(true);
        setError('');

        try {
            const user = await api.register(formData);
            login(user); // Update auth context
            onClose();
            navigate('/dream-wall');
        } catch (err) {
            console.error(err);
            // Show the actual error message from the backend (e.g., "User already exists")
            setError(err.message || 'Failed to enter. A soul with this email or name may already wander here.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night-900/90 backdrop-blur-md"
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-md bg-night-800 border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
            >
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -ml-10 -mb-10"></div>

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-starlight-200/50 hover:text-white transition-colors z-10"
                >
                    <X size={24} />
                </button>

                <div className="relative z-10">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center gap-2 justify-center mb-4">
                            <Sparkles className="text-gold-300" size={20} />
                        </div>
                        <h2 className="text-3xl font-display font-bold text-starlight-100 mb-2">Claim Your Identity</h2>
                        <p className="text-starlight-200/50 font-light">Before you step into the sanctuary...</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-200 text-sm rounded-xl text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Avatar Upload */}
                        <div className="flex justify-center mb-8">
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="w-24 h-24 rounded-full bg-black/20 border-2 border-dashed border-white/10 hover:border-gold-500/30 flex items-center justify-center cursor-pointer overflow-hidden transition-all group relative"
                            >
                                {formData.avatar ? (
                                    <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex flex-col items-center gap-1 text-starlight-200/30 group-hover:text-gold-300/80 transition-colors">
                                        <Upload size={20} />
                                        <span className="text-[10px] uppercase tracking-wide">Upload</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-xs text-white">Change</span>
                                </div>
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                accept="image/*"
                                className="hidden"
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="group">
                                <label className="block text-xs uppercase tracking-wider text-starlight-200/40 mb-1 ml-1 group-focus-within:text-gold-300/80 transition-colors">Digital Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3.5 text-starlight-200/20" size={18} />
                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleInputChange}
                                        placeholder="Anime char, alias..."
                                        className="w-full bg-black/20 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-starlight-100 placeholder:text-white/10 focus:border-gold-500/30 focus:ring-1 focus:ring-gold-500/30 transition-all outline-none"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="group">
                                <label className="block text-xs uppercase tracking-wider text-starlight-200/40 mb-1 ml-1 group-focus-within:text-gold-300/80 transition-colors">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3.5 text-starlight-200/20" size={18} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="soul@void.com"
                                        className="w-full bg-black/20 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-starlight-100 placeholder:text-white/10 focus:border-gold-500/30 focus:ring-1 focus:ring-gold-500/30 transition-all outline-none"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 bg-gold-500 hover:bg-gold-400 text-night-900 font-bold rounded-xl transition-all shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2 mt-8 disabled:opacity-50 disabled:cursor-not-allowed group"
                        >
                            <span>{isSubmitting ? 'Entering...' : 'Enter Sanctuary'}</span>
                            {!isSubmitting && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default RegisterModal;
