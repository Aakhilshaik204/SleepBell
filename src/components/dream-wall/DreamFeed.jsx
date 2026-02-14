import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import DreamCard from './DreamCard';
import UserProfileModal from '../profile/UserProfileModal';
import { AnimatePresence, motion } from 'framer-motion';

const DreamFeed = ({ onDreamClick }) => {
    const [dreams, setDreams] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [selectedUser, setSelectedUser] = useState(null);

    const fetchDreams = async () => {
        try {
            const data = await api.getDreams();
            setDreams(data);
        } catch (error) {
            console.error("Failed to fetch dreams:", error);
            // Fallback mock data if API fails
            setDreams([
                { id: '1', content: "The server sleeps but my mind wanders...", authorName: "System", timestamp: new Date().toISOString(), resonates: 0 },
                { id: '2', content: "I dreamt of a city made of gold and silence.", authorName: "Wanderer", timestamp: new Date().toISOString(), resonates: 5 },
                { id: '3', content: "Why do we fall when we close our eyes?", authorName: "Echo", timestamp: new Date().toISOString(), resonates: 2 },
            ]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDreams();
        // Poll every 30 seconds
        const interval = setInterval(fetchDreams, 30000);
        return () => clearInterval(interval);
    }, []);

    const handleResonate = async (dreamId) => {
        // Optimistic update
        setDreams(prev => prev.map(d => d._id === dreamId ? { ...d, resonates: (d.resonates || 0) + 1 } : d));
        try {
            await api.resonateDream(dreamId);
        } catch (error) {
            console.error("Failed to resonate:", error);
        }
    };

    const handleProfileClick = (dream) => {
        if (dream.user || dream.authorId) {
            navigate(`/profile/${dream.user || dream.authorId}`);
        }
    };

    const handleWhisper = (user) => {
        setSelectedUser(null);
        navigate('/presence');
    };

    // Masonry Logic
    const columns = [[], [], []];
    dreams.forEach((dream, i) => {
        columns[i % 3].push(dream);
    });

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="w-8 h-8 border-2 border-gold-300 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="relative w-full pb-24">
            {/* Masonry Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max px-4 md:px-0">
                {columns.map((colDreams, colIndex) => (
                    <div key={colIndex} className="flex flex-col gap-6">
                        {/* Parallax offset attempt using layout animation */}
                        <motion.div
                            initial={{ y: colIndex * 40 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, delay: colIndex * 0.2 }}
                            className="flex flex-col gap-6"
                        >
                            {colDreams.map((dream) => (
                                <DreamCard
                                    key={dream._id || dream.id}
                                    dream={dream}
                                    onResonate={handleResonate}
                                    onProfileClick={() => handleProfileClick(dream)}
                                    onDreamClick={onDreamClick}
                                />
                            ))}
                        </motion.div>
                    </div>
                ))}
            </div>

            {dreams.length === 0 && (
                <div className="text-center text-starlight-200/40 py-20 font-light">
                    No dreams have drifted here yet. Be the first to whisper into the void.
                </div>
            )}

            <UserProfileModal
                user={selectedUser}
                isOpen={!!selectedUser}
                onClose={() => setSelectedUser(null)}
                onWhisper={handleWhisper}
            />
        </div>
    );
};

export default DreamFeed;
