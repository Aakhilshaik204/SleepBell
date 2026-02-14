import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Star, Send, ChevronDown, ChevronUp } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useState, useRef } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const DreamCard = ({ dream, onResonate, onProfileClick, onDreamClick }) => {
    const [resonated, setResonated] = useState(false);
    const [saved, setSaved] = useState(false);
    const [likesCount, setLikesCount] = useState(dream.resonates || 0);

    // Comment Section State
    const [isExpanded, setIsExpanded] = useState(false);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loadingComments, setLoadingComments] = useState(false);
    // Local comment count to handle updates before re-fetch
    const [localCommentCount, setLocalCommentCount] = useState(dream.commentCount || 0);

    const { profile } = useAuth();
    const commentInputRef = useRef(null);
    const navigate = useNavigate();

    // Data Resolution (Handle populated author or fallback)
    const authorDisplay = dream.author?.username || dream.authorName || 'Anonymous';
    const avatarDisplay = dream.author?.avatar || dream.authorAvatar;
    const authorId = dream.author?._id || dream.author || dream.authorUid;

    const handleResonate = (e) => {
        e.stopPropagation();
        if (!resonated) {
            onResonate(dream._id || dream.id);
            setResonated(true);
            setLikesCount(prev => prev + 1);
        }
    };

    const handleSave = async (e) => {
        e.stopPropagation();
        setSaved(!saved);
        try {
            await api.saveDream(dream._id || dream.id);
        } catch (error) {
            console.error("Failed to save", error);
            setSaved(false); // Rollback
        }
    };

    const toggleComments = async (e) => {
        e.stopPropagation();
        setIsExpanded(!isExpanded);
        if (!isExpanded && comments.length === 0) {
            setLoadingComments(true);
            try {
                const data = await api.getComments(dream._id || dream.id);
                setComments(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Failed to load comments", error);
                setComments([]);
            } finally {
                setLoadingComments(false);
            }
        }
    };

    const handlePostComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const previousComments = [...comments];
        const comment = {
            text: newComment,
            authorName: profile?.username || 'Wanderer',
            authorAvatar: profile?.avatar,
            timestamp: new Date().toISOString(),
            _id: Date.now().toString() // Temp ID
        };

        // Optimistic update
        setComments(prev => [...prev, comment]);
        setLocalCommentCount(prev => prev + 1);
        setNewComment('');

        try {
            await api.postComment(dream._id || dream.id, comment);
        } catch (error) {
            console.error("Failed to post comment", error);
            // Rollback
            setComments(previousComments);
            setLocalCommentCount(prev => prev - 1);
            setNewComment(comment.text); // Restore text
            alert("Failed to echo. Is the connection open?");
        }
    };

    const handleProfileNavigation = (e) => {
        e.stopPropagation(); // Prevent card click if any
        if (authorId) {
            navigate(`/profile/${authorId}`);
        } else {
            console.warn("No author ID found for navigation", dream);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            layout
            onClick={() => onDreamClick && onDreamClick(dream)}
            className={`rounded-2xl bg-night-900/60 border border-gold-500/10 overflow-hidden relative group backdrop-blur-md transition-all duration-500 cursor-pointer ${isExpanded ? 'ring-1 ring-gold-500/30' : 'hover:border-gold-500/30'}`}
        >


            {/* Header */}
            <div className="p-4 flex items-center justify-between border-b border-white/5 bg-white/5 relative z-10">
                <button
                    onClick={handleProfileNavigation}
                    className="flex items-center gap-3 text-left group/profile"
                >
                    <div className="w-8 h-8 rounded-full border border-gold-500/20 p-0.5 group-hover/profile:border-gold-500/60 transition-colors">
                        {avatarDisplay ? (
                            <img src={avatarDisplay} alt={authorDisplay} className="w-full h-full rounded-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-night-800 rounded-full flex items-center justify-center">
                                <span className="text-xs font-bold text-gold-500">{authorDisplay[0]}</span>
                            </div>
                        )}
                    </div>
                    <div>
                        <h4 className="text-starlight-100 font-display text-sm tracking-wide group-hover/profile:text-gold-300 transition-colors">{authorDisplay}</h4>
                        <span className="text-[10px] text-starlight-200/30 block uppercase tracking-wider">
                            {dream.timestamp ? formatDistanceToNow(new Date(dream.timestamp), { addSuffix: true }) : 'Just now'}
                        </span>
                    </div>
                </button>

                <button
                    onClick={handleSave}
                    className={`transition-colors p-2 hover:bg-white/5 rounded-full ${saved ? 'text-gold-400' : 'text-starlight-200/20 hover:text-gold-400/50'}`}
                >
                    <Star size={16} fill={saved ? "currentColor" : "none"} />
                </button>
            </div>

            {/* Content & Media */}
            <div className={`p-6 flex flex-col items-center justify-center relative bg-gradient-to-b from-transparent to-black/20 min-h-[160px]`}>
                <p className="text-lg text-starlight-100 font-light text-center leading-relaxed drop-shadow-sm font-serif italic selection:bg-gold-500/30 opacity-90 mb-4 whitespace-pre-wrap">
                    "{dream.content}"
                </p>

                {dream.mediaUrl && (
                    <div className="w-full mt-4 rounded-xl overflow-hidden border border-white/10 shadow-lg relative max-h-[400px]">
                        {dream.mediaType === 'video' ? (
                            <video
                                src={dream.mediaUrl}
                                controls
                                className="w-full h-full object-contain bg-black/50"
                            />
                        ) : (
                            <img
                                src={dream.mediaUrl}
                                alt="Dream Media"
                                className="w-full h-full object-contain bg-black/50"
                            />
                        )}
                    </div>
                )}
            </div>

            {/* Actions */}
            <div className="px-4 py-3 flex items-center justify-between bg-black/20 relative z-10">
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleResonate}
                        className="group/btn flex items-center gap-2 text-xs text-starlight-200/50 hover:text-gold-400 transition-colors"
                    >
                        <Heart
                            size={18}
                            className={`transition-all duration-300 ${resonated ? 'fill-gold-500 text-gold-500 scale-125' : 'group-hover/btn:text-gold-400'}`}
                        />
                        <span>{likesCount}</span>
                    </button>

                    <button
                        onClick={toggleComments}
                        className={`flex items-center gap-2 text-xs transition-colors ${isExpanded ? 'text-gold-400' : 'text-starlight-200/50 hover:text-gold-400'}`}
                    >
                        <MessageCircle size={18} />
                        <span>{localCommentCount > 0 ? localCommentCount : ''}</span>
                    </button>
                </div>

                <div className="text-[10px] text-starlight-200/20 font-mono tracking-widest">
                    #{dream._id ? dream._id.slice(-4) : '0000'}
                </div>
            </div>

            {/* Inline Comments Section (Accordion) */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-black/40 border-t border-gold-500/10 relative z-10"
                    >
                        <div className="p-4 space-y-4">
                            {/* Scrollable List */}
                            <div className="max-h-[200px] overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-gold-500/20 scrollbar-track-transparent">
                                {loadingComments ? (
                                    <div className="text-center text-xs text-starlight-200/30 py-4">Loading echoes...</div>
                                ) : comments.length === 0 ? (
                                    <div className="text-center text-xs text-starlight-200/30 py-4 italic">No echoes yet. Whisper first.</div>
                                ) : (
                                    comments.map((comment, idx) => (
                                        <div key={comment._id || idx} className="flex gap-2.5">
                                            <div className="w-6 h-6 rounded-full bg-white/5 flex-shrink-0 overflow-hidden border border-white/10 mt-1">
                                                {comment.authorAvatar ? (
                                                    <img src={comment.authorAvatar} alt="avatar" className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-[8px] font-bold text-gold-500">
                                                        {(comment.authorName || '?')[0]}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-0.5">
                                                    <span className="text-[10px] font-bold text-gold-300">{comment.authorName || 'Wanderer'}</span>
                                                    <span className="text-[9px] text-starlight-200/30">
                                                        {comment.timestamp ? formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true }) : 'Just now'}
                                                    </span>
                                                </div>
                                                <p className="text-starlight-100 text-sm font-light leading-relaxed opacity-80">{comment.text}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Input Area */}
                            <form onSubmit={handlePostComment} className="relative mt-2">
                                <input
                                    ref={commentInputRef}
                                    type="text"
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Write an echo..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-3 pr-10 text-sm text-starlight-100 focus:outline-none focus:border-gold-500/30 focus:bg-white/10 transition-colors placeholder:text-starlight-200/20"
                                />
                                <button
                                    type="submit"
                                    disabled={!newComment.trim()}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gold-500 hover:text-gold-300 disabled:opacity-30 disabled:hover:text-gold-500 transition-colors"
                                >
                                    <Send size={14} />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default DreamCard;
