import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, X, PenTool } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';

const ComposeDream = ({ onClose }) => {
    const [content, setContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { profile } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        setIsSubmitting(true);
        try {
            await api.postDream({
                content: content.trim(),
                authorName: profile?.username || 'Anonymous',
                authorAvatar: profile?.avatar || '',
                author: profile?._id // Ensure we send the User ID
            });
            setContent('');
            onClose();
            // Optionally trigger a refresh of the feed here or let polling handle it
        } catch (error) {
            console.error("Error posting dream:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
            <div className="w-full max-w-lg bg-night-800 border border-white/10 rounded-2xl p-6 shadow-2xl relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-starlight-200/50 hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>

                <h3 className="text-xl font-display font-medium text-gold-300 mb-4 flex items-center gap-2">
                    <PenTool size={18} />
                    Cast a Dream
                </h3>

                <form onSubmit={handleSubmit}>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Share a thought, a dream, or a wish for the night..."
                        className="w-full h-40 bg-black/20 text-starlight-100 p-4 rounded-xl border border-white/5 focus:border-gold-500/30 focus:ring-1 focus:ring-gold-500/30 outline-none resize-none placeholder:text-starlight-200/20 text-lg font-light leading-relaxed scrollbar-thin scrollbar-thumb-white/10"
                        maxLength={280}
                        required
                    />

                    <div className="flex justify-between items-center mt-4">
                        <span className="text-xs text-starlight-200/30">
                            Posting as <span className="text-gold-300/80">{profile?.username}</span>
                        </span>
                        <button
                            type="submit"
                            disabled={isSubmitting || !content.trim()}
                            className="px-6 py-2 bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 border border-gold-500/30 rounded-full transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Casting...' : 'Release to the Sky'}
                            {!isSubmitting && <Send size={14} />}
                        </button>
                    </div>
                </form>
            </div>
        </motion.div>
    );
};

export default ComposeDream;
