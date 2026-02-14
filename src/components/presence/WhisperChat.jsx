import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import UserProfileModal from '../profile/UserProfileModal';

const WhisperChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const { profile } = useAuth();
    const bottomRef = useRef(null);
    const navigate = useNavigate();

    const handleProfileClick = (msg) => {
        // We need author's ID. 
        // We haven't been saving authorId in messages. 
        // Only author (name) and authorAvatar.
        // We need to update existing messages or just try to find user by name?
        // Or better yet, we can't easily link to profile without ID.
        // For now, if we can't link, we might show a toast or nothing.
        // But let's assume we can try to find them or if msg has authorId (we should add it).
        // I'll add `authorId` to Whisper model too next.
        if (msg.authorId) {
            navigate(`/profile/${msg.authorId}`);
        } else {
            // Fallback: search by name? Or just show toast.
            console.log("No author ID for whisper");
        }
    };

    const fetchWhispers = async () => {
        try {
            const data = await api.getWhispers();
            // Data from API is sorted by timestamp (oldest first if used sort({timestamp: 1}) in backend)
            // But frontend map expects them in order. verify backend sort.
            // Backend: sort({ timestamp: 1 }) -> Oldest first.
            // UI maps them top to bottom. This is correct for chat.
            setMessages(data);
        } catch (error) {
            console.error("Failed to fetch whispers", error);
        }
    };

    useEffect(() => {
        if (!isOpen) return;

        fetchWhispers();
        const interval = setInterval(fetchWhispers, 5000); // Poll every 5s for chat

        return () => clearInterval(interval);
    }, [isOpen]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const text = newMessage.trim();
        setNewMessage(''); // optimistic clear

        // Optimistic UI update
        const optimisticMsg = {
            _id: Date.now().toString(),
            text,
            author: profile?.nightName || 'You',
            timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, optimisticMsg]);

        try {
            await api.postWhisper({
                text: text,
                author: profile?.username || 'Shadow',
                authorAvatar: profile?.avatar || '',
                authorId: profile?._id // Send ID for linking
            });
            fetchWhispers(); // Refresh to get real ID/timestamp
        } catch (err) {
            console.error("Failed to whisper", err);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="mb-4 w-80 h-96 bg-night-800/90 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-3 border-b border-white/5 flex justify-between items-center bg-white/5">
                            <span className="text-sm font-display text-gold-300 tracking-wider">Whispers</span>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white/40 hover:text-white transition-colors"
                                aria-label="Close chat"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
                            {messages.length === 0 && (
                                <div className="text-center text-xs text-white/20 mt-10">
                                    The silence is heavy... speak first.
                                </div>
                            )}
                            {messages.map((msg) => (
                                <div key={msg._id || msg.id} className="flex gap-2 animate-fade-in group">
                                    {msg.authorAvatar ? (
                                        <button onClick={() => handleProfileClick(msg)}>
                                            <img src={msg.authorAvatar} alt={msg.author} className="w-6 h-6 rounded-full object-cover border border-white/10 mt-1 hover:border-gold-300 transition-colors" />
                                        </button>
                                    ) : (
                                        <button onClick={() => handleProfileClick(msg)} className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center mt-1 border border-white/10 hover:border-gold-300 transition-colors">
                                            <span className="text-[10px] text-starlight-200/50">{msg.author?.[0]}</span>
                                        </button>
                                    )}
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gold-300/50 mb-0.5 uppercase tracking-wider">{msg.author}</span>
                                        <p className="text-sm text-starlight-200/90 font-light leading-snug">{msg.text}</p>
                                    </div>
                                </div>
                            ))}
                            <div ref={bottomRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSend} className="p-3 border-t border-white/5 flex gap-2 bg-black/20">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Whisper into the dark..."
                                className="flex-1 bg-transparent text-sm text-starlight-100 placeholder:text-white/20 border-none focus:ring-0 outline-none"
                            />
                            <button
                                type="submit"
                                disabled={!newMessage.trim()}
                                className="text-gold-300 hover:text-gold-200 disabled:opacity-30 transition-colors"
                                aria-label="Send whisper"
                            >
                                <Send size={16} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-gold-500/20 backdrop-blur-md ${isOpen
                    ? 'bg-gold-500 text-night-900 rotate-90'
                    : 'bg-night-800/80 text-gold-300 border border-gold-300/30'
                    }`}
                aria-label="Toggle whispers"
            >
                {isOpen ? <X size={20} /> : <MessageCircle size={20} />}
            </button>
        </div>
    );
};

export default WhisperChat;
