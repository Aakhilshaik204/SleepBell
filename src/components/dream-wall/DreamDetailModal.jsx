import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, MessageCircle, Send } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { api } from '../../services/api'; // Adjust path as needed
import { useAuth } from '../../contexts/AuthContext'; // Adjust path as needed

const DreamDetailModal = ({ dream, onClose, onResonate }) => {
    const { profile } = useAuth();
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loadingComments, setLoadingComments] = useState(true);
    const [likesCount, setLikesCount] = useState(dream.resonates || 0);
    const [resonated, setResonated] = useState(false);

    // Scroll to bottom of comments on load/update
    const commentsEndRef = useRef(null);

    // Fetch comments on mount
    useEffect(() => {
        const fetchComments = async () => {
            try {
                const data = await api.getComments(dream._id || dream.id);
                setComments(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Failed to load comments", error);
            } finally {
                setLoadingComments(false);
            }
        };
        fetchComments();
    }, [dream._id]);

    const handlePostComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const comment = {
            text: newComment,
            authorName: profile?.username || 'Wanderer',
            authorAvatar: profile?.avatar,
            timestamp: new Date().toISOString(),
            _id: Date.now().toString()
        };

        setComments(prev => [...prev, comment]);
        setNewComment('');

        try {
            await api.postComment(dream._id || dream.id, comment);
        } catch (error) {
            console.error("Failed to post comment", error);
        }
    };

    const handleResonate = () => {
        if (!resonated) {
            onResonate(dream._id || dream.id);
            setResonated(true);
            setLikesCount(prev => prev + 1);
        }
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-night-950/80 backdrop-blur-sm"
                />

                {/* Modal Content */}
                <motion.div
                    layoutId={`dream-card-${dream._id}`} // Shared layout ID if possible, else generic
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-4xl bg-night-900 border border-gold-500/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 rounded-full text-starlight-200 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>

                    {/* Left Side: Media & Content */}
                    <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-gradient-to-br from-night-900 to-night-800 scrollbar-thin scrollbar-thumb-gold-500/10">
                        {/* Author Info */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full border border-gold-500/30 overflow-hidden">
                                {dream.author?.avatar ? (
                                    <img src={dream.author.avatar} alt="avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-night-800 flex items-center justify-center text-xs font-bold text-gold-500">
                                        {(dream.authorName || '?')[0]}
                                    </div>
                                )}
                            </div>
                            <div>
                                <h3 className="text-starlight-100 font-display text-lg">{dream.authorName || 'Anonymous'}</h3>
                                <span className="text-xs text-starlight-200/40 uppercase tracking-widest">
                                    {dream.timestamp ? formatDistanceToNow(new Date(dream.timestamp), { addSuffix: true }) : 'Just now'}
                                </span>
                            </div>
                        </div>

                        {/* Text Content */}
                        <p className="text-xl md:text-2xl text-starlight-100 font-serif font-light leading-relaxed whitespace-pre-wrap mb-8">
                            "{dream.content}"
                        </p>

                        {/* Media */}
                        {dream.mediaUrl && (
                            <div className="rounded-xl overflow-hidden border border-white/5 bg-black/20 mb-6">
                                {dream.mediaType === 'video' ? (
                                    <video src={dream.mediaUrl} controls className="w-full max-h-[500px] object-contain" />
                                ) : (
                                    <img src={dream.mediaUrl} alt="Dream visual" className="w-full max-h-[500px] object-contain" />
                                )}
                            </div>
                        )}

                        {/* Stats Row */}
                        <div className="flex items-center gap-6 mt-8 pt-6 border-t border-white/5">
                            <button onClick={handleResonate} className="flex items-center gap-2 group">
                                <Heart size={24} className={`transition-colors ${resonated ? 'fill-gold-500 text-gold-500' : 'text-starlight-200/40 group-hover:text-gold-500'}`} />
                                <span className="text-sm font-mono text-starlight-200/60">{likesCount} Resonances</span>
                            </button>
                            <div className="flex items-center gap-2 text-starlight-200/40">
                                <MessageCircle size={24} />
                                <span className="text-sm font-mono">{comments.length} Echoes</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Comments (Desktop) / Bottom (Mobile) */}
                    <div className="w-full md:w-[350px] bg-black/20 flex flex-col border-l border-white/5 h-[400px] md:h-auto">
                        <div className="p-4 border-b border-white/5 bg-white/5">
                            <h4 className="text-sm font-display text-gold-300 tracking-wide uppercase">Echoes</h4>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
                            {loadingComments ? (
                                <div className="text-center text-starlight-200/20 py-8 text-sm">Listening for echoes...</div>
                            ) : comments.length === 0 ? (
                                <div className="text-center text-starlight-200/20 py-8 text-sm italic">The void is silent. Be the first to whisper.</div>
                            ) : (
                                comments.map((comment, i) => (
                                    <div key={i} className="flex gap-3 text-sm">
                                        <div className="w-8 h-8 rounded-full bg-white/5 flex-shrink-0 border border-white/10 mt-1 overflow-hidden">
                                            {comment.authorAvatar ? (
                                                <img src={comment.authorAvatar} alt="av" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-[10px] text-gold-500">{(comment.authorName || '?')[0]}</div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-baseline justify-between mb-1">
                                                <span className="font-bold text-gold-500/80 text-xs">{comment.authorName}</span>
                                                <span className="text-[10px] text-white/20">{comment.timestamp ? formatDistanceToNow(new Date(comment.timestamp)) : ''}</span>
                                            </div>
                                            <p className="text-starlight-200/80 font-light leading-relaxed">{comment.text}</p>
                                        </div>
                                    </div>
                                ))
                            )}
                            <div ref={commentsEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handlePostComment} className="p-4 border-t border-white/5 bg-night-900/50">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Whisper back..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-sm text-starlight-100 focus:outline-none focus:border-gold-500/30 transition-colors placeholder:text-white/20"
                                />
                                <button
                                    type="submit"
                                    disabled={!newComment.trim()}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gold-500 hover:text-gold-300 disabled:opacity-30 transition-colors"
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default DreamDetailModal;
