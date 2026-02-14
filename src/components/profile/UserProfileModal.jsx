import { motion, AnimatePresence } from 'framer-motion';
import { X, Moon, MessageCircle, Star, Sparkles, MapPin, Calendar, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { formatDistanceToNow } from 'date-fns';

const UserProfileModal = ({ user, isOpen, onClose, onWhisper }) => {
    const { profile: currentUser } = useAuth();
    const isOwnProfile = currentUser?.email === user?.email;

    if (!isOpen || !user) return null;

    // Mock stats for now (connect to real data later)
    const stats = [
        { label: 'Dreams Cast', value: user.dreamsCount || 0, icon: Moon },
        { label: 'Resonates', value: user.resonatesReceived || 0, icon: Star },
        { label: 'Whispers', value: user.whispersSent || 0, icon: MessageCircle },
    ];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night-900/80 backdrop-blur-md"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 30 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 30, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-lg bg-night-800 border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative"
                >
                    {/* Header / Banner */}
                    <div className="h-32 bg-gradient-to-r from-indigo-900 via-purple-900 to-night-900 relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gold-500/20 rounded-full blur-3xl"></div>
                        <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-starlight-100 rounded-full backdrop-blur-sm transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Profile Info */}
                    <div className="px-8 pb-8 -mt-16 relative">
                        <div className="flex justify-between items-end mb-6">
                            <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-br from-gold-400 to-indigo-500 shadow-lg">
                                {user.avatar ? (
                                    <img src={user.avatar} alt={user.username} className="w-full h-full rounded-full object-cover bg-night-900" />
                                ) : (
                                    <div className="w-full h-full rounded-full bg-night-900 flex items-center justify-center">
                                        <span className="text-4xl font-bold text-starlight-100">{user.username?.[0]}</span>
                                    </div>
                                )}
                            </div>

                            {!isOwnProfile && (
                                <button
                                    onClick={() => onWhisper(user)}
                                    className="px-6 py-2.5 bg-gold-500 hover:bg-gold-400 text-night-900 font-bold rounded-xl shadow-lg shadow-gold-500/20 transition-all flex items-center gap-2 mb-2"
                                >
                                    <MessageCircle size={18} />
                                    <span>Whisper</span>
                                </button>
                            )}
                        </div>

                        <div>
                            <h2 className="text-3xl font-display font-bold text-starlight-100 flex items-center gap-2">
                                {user.username}
                                <Sparkles size={18} className="text-gold-300" />
                            </h2>
                            <p className="text-starlight-200/50 font-light text-sm mb-6 flex items-center gap-4 mt-2">
                                <span className="flex items-center gap-1.5">
                                    <User size={14} />
                                    {user.nightName || 'Wanderer'}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Calendar size={14} />
                                    Joined {user.joinedAt ? formatDistanceToNow(new Date(user.joinedAt), { addSuffix: true }) : 'recently'}
                                </span>
                            </p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center hover:bg-white/10 transition-colors">
                                    <stat.icon size={20} className="text-gold-300 mx-auto mb-2 opacity-80" />
                                    <div className="text-2xl font-bold text-starlight-100 mb-0.5">{stat.value}</div>
                                    <div className="text-[10px] uppercase tracking-wider text-starlight-200/40">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Recent Activity Section (Placeholder) */}
                        <div>
                            <h3 className="text-sm font-bold text-starlight-200 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">
                                Dream Echoes
                            </h3>
                            <div className="text-center py-8 text-starlight-200/30 font-light text-sm italic">
                                "The dreams of this soul are written in the stars..."
                                <br />
                                <span className="text-xs opacity-50 not-italic mt-2 block">(History coming soon)</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default UserProfileModal;
