import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DreamFeed from '../components/dream-wall/DreamFeed';
import { useAuth } from '../contexts/AuthContext';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DreamDetailModal from '../components/dream-wall/DreamDetailModal';
import { api } from '../services/api';

const DreamWall = () => {
    const { profile } = useAuth();
    const navigate = useNavigate();
    const [selectedDream, setSelectedDream] = useState(null);

    const handleResonate = async (dreamId) => {
        try {
            await api.resonateDream(dreamId);
        } catch (error) {
            console.error("Failed to resonate", error);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 relative">
            <div className="absolute top-4 right-4 z-30">
                <button
                    onClick={() => navigate(`/profile/${profile?._id || 'me'}`)}
                    className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all group"
                >
                    <div className="w-6 h-6 rounded-full overflow-hidden border border-white/20">
                        {profile?.avatar ? (
                            <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-night-900 flex items-center justify-center">
                                <span className="text-[10px] font-bold text-starlight-100">{profile?.username?.[0] || 'U'}</span>
                            </div>
                        )}
                    </div>
                    <span className="text-sm text-starlight-200 group-hover:text-starlight-100 hidden sm:inline">{profile?.username}</span>
                </button>
            </div>

            <div className="flex flex-col items-center mb-12 border-b border-white/5 pb-8 text-center pt-8">
                <h2 className="text-3xl font-display font-bold text-starlight-100 mb-2 tracking-tight">The Dream Wall</h2>
                <p className="text-starlight-200/50 font-light max-w-md mx-auto">
                    Whispers of wandering souls. Scroll to connect.
                </p>
            </div>

            <DreamFeed onDreamClick={setSelectedDream} />

            {/* Modal */}
            {selectedDream && (
                <DreamDetailModal
                    dream={selectedDream}
                    onClose={() => setSelectedDream(null)}
                    onResonate={handleResonate}
                />
            )}

            {/* Floating Action Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/compose')}
                className="fixed bottom-24 right-6 w-14 h-14 bg-gold-500 text-night-900 rounded-full shadow-lg shadow-gold-500/20 flex items-center justify-center z-40 hover:bg-gold-400 transition-colors"
                aria-label="Cast a Dream"
            >
                <Plus size={24} />
            </motion.button>
        </div>
    );
};

export default DreamWall;
