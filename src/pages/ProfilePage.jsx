import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Moon, Star, MapPin, Calendar, Settings, ArrowLeft, Users, MessageCircle, Plus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import DreamCard from '../components/dream-wall/DreamCard';
import SettingsModal from '../components/profile/SettingsModal';
import { formatDistanceToNow } from 'date-fns';

const ProfilePage = () => {
    const { userId } = useParams();
    const { profile, updateProfile } = useAuth();
    const navigate = useNavigate();

    // Determine if we are viewing our own profile
    // If userId is 'me' or matches current user's ID (we need to store ID in profile context properly)
    // For now, let's use email as a proxy or just handle 'me'
    const isOwnProfile = userId === 'me' || (profile && profile._id === userId);

    const [userData, setUserData] = useState(null);
    const [userDreams, setUserDreams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('dreams'); // 'dreams', 'compass'
    const [showSettings, setShowSettings] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // If 'me', we need to know our own ID. 
                // Since our auth is simple localStorage, we might not have _id there if we didn't save it on login/register return.
                // Let's assume we can fetch by email if needed, or we saved _id.
                // For this implementation, we need _id. 
                // Workaround: if 'me' and we have profile, use profile._id if available.
                // If not available, we might need to fetch by email (would need new route) or assume profile has _id.

                let idToFetch = userId;
                if (userId === 'me') {
                    if (profile?._id) {
                        idToFetch = profile._id;
                    } else {
                        // Fallback or wait? 
                        // If we don't have ID, maybe simple auth response needs to be checked.
                        // Let's assume profile has _id for now.
                        if (!profile) return; // Wait for auth
                        // If still no _id, we might be in trouble. Let's rely on passed user object from prev screens if possible? No, deep link.
                        // We need a way to get "me".
                        // Let's implement /api/auth/me GET? Or just use what we have.
                        // Ideally, login response should have _id. 
                        // Let's update AuthContext to ensure it has _id.
                        idToFetch = profile._id;
                    }
                }

                if (!idToFetch) return;

                const data = await api.getUserProfile(idToFetch);
                setUserData(data.user);
                setUserDreams(data.dreams);
            } catch (err) {
                console.error("Failed to fetch profile", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [userId, profile]);

    if (loading) {
        return (
            <div className="min-h-screen pt-24 flex justify-center items-center">
                <div className="w-8 h-8 border-2 border-gold-300 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!userData) {
        return (
            <div className="min-h-screen pt-24 text-center text-starlight-200">
                User not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-20 pb-20 px-4 container mx-auto max-w-4xl relative">
            {/* Ambient Background for Profile */}
            <div className="fixed inset-0 pointer-events-none z-[-1]">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-[128px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[128px]" />
            </div>

            {/* Header / Cover */}
            <div className="relative rounded-3xl overflow-hidden bg-night-800 border border-gold-500/10 shadow-2xl mb-8 group">
                {/* Banner */}
                <div className="h-48 bg-gradient-to-br from-black via-night-900 to-gold-900/20 relative">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                    <button
                        onClick={() => navigate(-1)}
                        className="absolute top-6 left-6 p-2 bg-black/20 hover:bg-black/40 text-starlight-100 rounded-full backdrop-blur-sm transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </button>

                    {isOwnProfile && (
                        <button
                            onClick={() => setShowSettings(true)}
                            className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 text-starlight-100 rounded-full backdrop-blur-sm transition-colors"
                        >
                            <Settings size={20} />
                        </button>
                    )}
                </div>

                {/* Profile Details */}
                <div className="px-8 pb-8 relative">
                    <div className="flex flex-col md:flex-row items-end -mt-16 mb-6 gap-6">
                        {/* Avatar */}
                        <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-br from-gold-400 to-indigo-500 shadow-lg relative z-10">
                            {userData.avatar ? (
                                <img src={userData.avatar} alt={userData.username} className="w-full h-full rounded-full object-cover bg-night-900" />
                            ) : (
                                <div className="w-full h-full rounded-full bg-night-900 flex items-center justify-center">
                                    <span className="text-4xl font-bold text-starlight-100">{userData.username?.[0]}</span>
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-3xl font-display font-bold text-starlight-100 flex items-center justify-center md:justify-start gap-2">
                                {userData.username}
                                <span className="px-2 py-0.5 rounded-full bg-gold-500/20 border border-gold-500/30 text-[10px] text-gold-300 uppercase tracking-widest font-sans font-bold">
                                    Dreamer
                                </span>
                            </h1>
                            <p className="text-starlight-200/50 font-light text-sm flex items-center justify-center md:justify-start gap-4 mt-2">
                                <span className="flex items-center gap-1.5">
                                    <User size={14} />
                                    {userData.nightName || 'Wanderer'}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Calendar size={14} />
                                    Joined {userData.joinedAt ? formatDistanceToNow(new Date(userData.joinedAt), { addSuffix: true }) : 'recently'}
                                </span>
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full md:w-auto">
                            {!isOwnProfile && (
                                <>
                                    <button className="flex-1 md:flex-none px-6 py-2.5 bg-white/5 hover:bg-white/10 text-starlight-100 font-bold rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2">
                                        <Users size={18} />
                                        <span>Connect</span>
                                    </button>
                                    <button className="flex-1 md:flex-none px-6 py-2.5 bg-gold-500 hover:bg-gold-400 text-night-900 font-bold rounded-xl shadow-lg shadow-gold-500/20 transition-all flex items-center justify-center gap-2">
                                        <MessageCircle size={18} />
                                        <span>Whisper</span>
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-starlight-100">{userDreams.length}</div>
                            <div className="text-[10px] uppercase tracking-wider text-starlight-200/40">Dreams Cast</div>
                        </div>
                        <div className="text-center border-l border-white/5">
                            <div className="text-2xl font-bold text-starlight-100">{userData.friends?.length || 0}</div>
                            <div className="text-[10px] uppercase tracking-wider text-starlight-200/40">Connections</div>
                        </div>
                        <div className="text-center border-l border-white/5">
                            <div className="text-2xl font-bold text-starlight-100">-</div> {/* Need to calc total resonates */}
                            <div className="text-[10px] uppercase tracking-wider text-starlight-200/40">Resonates</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Tabs */}
            <div className="flex gap-8 mb-6 border-b border-white/5 px-4">
                <button
                    onClick={() => setActiveTab('dreams')}
                    className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors relative ${activeTab === 'dreams' ? 'text-gold-300' : 'text-starlight-200/40 hover:text-starlight-200'
                        }`}
                >
                    Dreams
                    {activeTab === 'dreams' && (
                        <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />
                    )}
                </button>
                <button
                    onClick={() => setActiveTab('compass')}
                    className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors relative ${activeTab === 'compass' ? 'text-gold-300' : 'text-starlight-200/40 hover:text-starlight-200'
                        }`}
                >
                    Compass ({userData.friends?.length || 0})
                    {activeTab === 'compass' && (
                        <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />
                    )}
                </button>
                <button
                    onClick={() => setActiveTab('favorites')}
                    className={`pb-4 text-sm font-bold uppercase tracking-widest transition-colors relative ${activeTab === 'favorites' ? 'text-gold-300' : 'text-starlight-200/40 hover:text-starlight-200'
                        }`}
                >
                    Favorites ({userData.favorites?.length || 0})
                    {activeTab === 'favorites' && (
                        <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />
                    )}
                </button>
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
                {activeTab === 'dreams' ? (
                    <motion.div
                        key="dreams"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid gap-6"
                    >
                        {userDreams.length > 0 ? (
                            userDreams.map(dream => (
                                <DreamCard key={dream._id} dream={dream} />
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-starlight-200/30 gap-4">
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    {isOwnProfile ? <Plus size={32} className="text-gold-500/50" /> : <Moon size={32} className="text-starlight-200/20" />}
                                </div>
                                <p className="font-light italic">
                                    {isOwnProfile ? "You haven't cast any dreams yet." : "This soul has yet to whisper to the stars..."}
                                </p>
                                {isOwnProfile && (
                                    <button onClick={() => navigate('/dream-wall')} className="text-gold-300 hover:text-gold-200 text-sm font-bold uppercase tracking-wider mt-2">
                                        Cast a Dream
                                    </button>
                                )}
                            </div>
                        )}
                    </motion.div>
                ) : activeTab === 'compass' ? (
                    <motion.div
                        key="compass"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                        {userData.friends?.length > 0 ? (
                            userData.friends.map(friend => (
                                <div key={friend._id} className="bg-night-800 border border-white/5 p-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors" onClick={() => navigate(`/profile/${friend._id}`)}>
                                    <div className="w-12 h-12 rounded-full bg-white/5 overflow-hidden">
                                        {friend.avatar ? (
                                            <img src={friend.avatar} alt={friend.username} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-starlight-200/50 font-bold">{friend.username[0]}</div>
                                        )}
                                    </div>
                                    <div>
                                        <h4 className="text-starlight-100 font-bold">{friend.username}</h4>
                                        <span className="text-xs text-starlight-200/40">{friend.nightName || 'Wanderer'}</span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 text-starlight-200/30 font-light italic">
                                "Walking this path alone, for now..."
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        key="favorites"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid gap-6"
                    >
                        {userData.favorites?.length > 0 ? (
                            userData.favorites.map(dream => (
                                <DreamCard key={dream._id} dream={dream} />
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-starlight-200/30 gap-4">
                                <Star size={32} className="text-starlight-200/20" />
                                <p className="font-light italic">
                                    No stars collected yet.
                                </p>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Settings Modal (Reused) */}
            <SettingsModal
                isOpen={showSettings}
                onClose={() => setShowSettings(false)}
            />

        </div>
    );
};

export default ProfilePage;
