import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, User } from 'lucide-react';
import { api } from '../../services/api';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '../../contexts/AuthContext';

const CommentsModal = ({ dream, onClose }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();

    useEffect(() => {
        if (dream) {
            fetchComments();
        }
    }, [dream]);

    const fetchComments = async () => {
        try {
            const data = await api.getComments(dream._id || dream.id);
            setComments(data);
        } catch (error) {
            console.error("Failed to fetch comments", error);
            // Mock comments for now if backend not ready
            setComments([
                { _id: 'c1', text: "Deeply resonates...", authorName: "Echo", timestamp: new Date(Date.now() - 100000).toISOString() },
                { _id: 'c2', text: "I've felt this too.", authorName: "VoidWalker", timestamp: new Date(Date.now() - 500000).toISOString() }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const comment = {
            text: newComment,
            authorName: profile?.username || 'Wanderer',
            authorAvatar: profile?.avatar,
            timestamp: new Date().toISOString()
        };

        // Optimistic update
        setComments(prev => [...prev, { ...comment, _id: Date.now().toString() }]);
        setNewComment('');

        try {
            await api.postComment(dream._id || dream.id, comment);
        } catch (error) {
            console.error("Failed to post comment", error);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="w-full max-w-md bg-night-900 border border-gold-500/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[80vh]"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-night-800/50">
                    <h3 className="text-starlight-100 font-medium">Echoes</h3>
                    <button onClick={onClose} className="text-starlight-200/50 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Comments List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {loading ? (
                        <div className="text-center text-starlight-200/30 py-8">Listening to echoes...</div>
                    ) : comments.length === 0 ? (
                        <div className="text-center text-starlight-200/30 py-8 italic font-light">
                            No echoes yet. Be the first to whisper back.
                        </div>
                    ) : (
                        comments.map(comment => (
                            <div key={comment._id} className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-white/5 flex-shrink-0 overflow-hidden border border-white/10">
                                    {comment.authorAvatar ? (
                                        <img src={comment.authorAvatar} alt="avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-xs font-bold text-gold-500">
                                            {comment.authorName[0]}
                                        </div>
                                    )}
                                </div>
                                <div className="bg-white/5 rounded-2xl rounded-tl-none p-3 border border-white/5">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-bold text-gold-300">{comment.authorName}</span>
                                        <span className="text-[10px] text-starlight-200/30">{formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true })}</span>
                                    </div>
                                    <p className="text-starlight-100 text-sm font-light leading-relaxed">{comment.text}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="p-4 border-t border-white/5 bg-night-800/30">
                    <div className="relative">
                        <input
                            type="text"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Whisper a reply..."
                            className="w-full bg-black/40 border border-white/10 rounded-full py-3 pl-4 pr-12 text-starlight-100 focus:outline-none focus:border-gold-500/50 transition-colors placeholder:text-starlight-200/20"
                        />
                        <button
                            type="submit"
                            disabled={!newComment.trim()}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-gold-500 text-night-900 rounded-full hover:bg-gold-400 disabled:opacity-50 disabled:bg-white/10 disabled:text-starlight-200/20 transition-all"
                        >
                            <Send size={14} />
                        </button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
};

export default CommentsModal;
