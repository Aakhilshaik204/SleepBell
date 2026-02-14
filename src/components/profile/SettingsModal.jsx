import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Upload, LogOut, Save, Sparkles } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const SettingsModal = ({ isOpen, onClose }) => {
    const { profile, updateProfile, logout } = useAuth();
    const [formData, setFormData] = useState({
        username: '',
        avatar: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (profile) {
            setFormData({
                username: profile.username || '',
                avatar: profile.avatar || ''
            });
        }
    }, [profile, isOpen]);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setMessage({ type: '', text: '' });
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
        setMessage({ type: '', text: '' });

        try {
            // We need to send email to identify user in backend as per current simple auth
            const updatedUser = await api.updateProfile({
                email: profile.email,
                ...formData
            });
            updateProfile(updatedUser);
            setMessage({ type: 'success', text: 'Profile updated successfully ✨' });
            setTimeout(() => {
                onClose();
                setMessage({ type: '', text: '' });
            }, 1000);
        } catch (err) {
            console.error(err);
            setMessage({ type: 'error', text: 'Failed to update profile.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLogout = () => {
        logout();
        onClose();
        navigate('/');
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night-900/90 backdrop-blur-md"
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20, opacity: 0 }}
                    className="w-full max-w-md bg-night-800 border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-starlight-200/50 hover:text-white transition-colors z-10"
                    >
                        <X size={24} />
                    </button>

                    <h2 className="text-2xl font-display font-bold text-starlight-100 mb-6 flex items-center gap-2">
                        <User className="text-gold-300" size={24} />
                        Profile Settings
                    </h2>

                    {message.text && (
                        <div className={`mb-6 p-3 rounded-xl text-sm text-center ${message.type === 'success' ? 'bg-green-500/10 text-green-200 border border-green-500/20' : 'bg-red-500/10 text-red-200 border border-red-500/20'}`}>
                            {message.text}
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

                        <div className="group">
                            <label className="block text-xs uppercase tracking-wider text-starlight-200/40 mb-1 ml-1 group-focus-within:text-gold-300/80 transition-colors">Digital Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3.5 text-starlight-200/20" size={18} />
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    className="w-full bg-black/20 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-starlight-100 placeholder:text-white/10 focus:border-gold-500/30 focus:ring-1 focus:ring-gold-500/30 transition-all outline-none"
                                    required
                                />
                            </div>
                        </div>

                        <div className="pt-4 flex gap-4">
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex-1 py-3 bg-white/5 hover:bg-red-500/10 text-starlight-200 hover:text-red-300 font-bold rounded-xl transition-all border border-white/10 hover:border-red-500/30 flex items-center justify-center gap-2"
                            >
                                <LogOut size={18} />
                                <span>Logout</span>
                            </button>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-[2] py-3 bg-gold-500 hover:bg-gold-400 text-night-900 font-bold rounded-xl transition-all shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <Save size={18} />
                                <span>{isSubmitting ? 'Saving...' : 'Save Changes'}</span>
                            </button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default SettingsModal;
