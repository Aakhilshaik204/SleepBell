import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, X, ArrowLeft, Stars, Image as ImageIcon, Film } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

const ComposeDreamPage = () => {
    const [content, setContent] = useState('');
    const [media, setMedia] = useState(null); // { url: string, type: 'image' | 'video' }
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fileInputRef = useRef(null);
    const { profile } = useAuth();
    const navigate = useNavigate();

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Size check (limit to 5MB for base64 safety)
        if (file.size > 5 * 1024 * 1024) {
            alert("File is too large. Please choose a file under 5MB.");
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setMedia({
                url: reader.result,
                type: file.type.startsWith('video') ? 'video' : 'image'
            });
        };
        reader.readAsDataURL(file);
    };

    const clearMedia = () => {
        setMedia(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim() && !media) return;

        setIsSubmitting(true);
        try {
            await api.postDream({
                content: content.trim(),
                authorName: profile?.username || 'Anonymous',
                authorAvatar: profile?.avatar || '',
                author: profile?._id,
                mediaUrl: media?.url || null,
                mediaType: media?.type || null
            });
            // Redirect back to wall on success
            navigate('/dream-wall');
        } catch (error) {
            console.error("Error posting dream:", error);
            alert("Failed to cast dream. The stars are silent.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-night-900 flex flex-col relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.05),transparent_70%)] pointer-events-none" />

            {/* Header */}
            <header className="p-6 flex items-center justify-between z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-starlight-200/50 hover:text-gold-400 transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span className="font-display tracking-wide text-sm">Return</span>
                </button>
                <div className="flex items-center gap-2 text-gold-500/80">
                    <Stars size={18} />
                    <span className="font-display font-bold tracking-widest text-sm uppercase">Starforge</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center p-6 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-2xl"
                >
                    <h1 className="text-3xl md:text-5xl font-display font-light text-starlight-100 mb-8 text-center leading-tight">
                        What does the <span className="text-gold-500 font-serif italic">night</span> whisper to you?
                    </h1>

                    <form onSubmit={handleSubmit} className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 via-purple-500/20 to-gold-500/20 rounded-2xl blur opacity-20 group-focus-within:opacity-50 transition-opacity duration-1000" />

                        <div className="relative bg-night-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl">
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="Cast your dream into the void..."
                                className="w-full h-32 md:h-48 bg-transparent text-starlight-100 text-lg md:text-2xl font-light leading-relaxed placeholder:text-starlight-200/20 focus:outline-none resize-none scrollbar-hide selection:bg-gold-500/30"
                                maxLength={5000}
                                autoFocus
                            />

                            {/* Media Preview */}
                            {media && (
                                <div className="mb-4 relative rounded-xl overflow-hidden border border-white/10 bg-black/40">
                                    <button
                                        type="button"
                                        onClick={clearMedia}
                                        className="absolute top-2 right-2 p-1 bg-black/60 rounded-full text-white/70 hover:text-white transition-colors z-10"
                                    >
                                        <X size={16} />
                                    </button>
                                    {media.type === 'video' ? (
                                        <video src={media.url} controls className="max-h-60 w-full object-contain" />
                                    ) : (
                                        <img src={media.url} alt="Attachment" className="max-h-60 w-full object-contain" />
                                    )}
                                </div>
                            )}

                            <div className="flex items-center justify-between mt-4 border-t border-white/5 pt-4">
                                <div className="flex items-center gap-4">
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileSelect}
                                        accept="image/*,video/*"
                                        className="hidden"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="text-starlight-200/50 hover:text-gold-400 transition-colors flex items-center gap-2 text-sm"
                                        title="Attach Image or Video"
                                    >
                                        <ImageIcon size={20} />
                                        <span className="hidden sm:inline">Add Media</span>
                                    </button>
                                    <span className="text-xs text-starlight-200/30 font-mono tracking-widest uppercase">
                                        {content.length}/5000
                                    </span>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting || (!content.trim() && !media)}
                                    className="px-8 py-3 bg-gold-500 text-night-900 font-bold tracking-wide rounded-full shadow-lg shadow-gold-500/20 hover:bg-gold-400 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:grayscale disabled:hover:scale-100 transition-all flex items-center gap-3"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-night-900 border-t-transparent rounded-full animate-spin" />
                                            <span>Weaving...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Cast Dream</span>
                                            <Send size={16} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>

                    <p className="text-center text-starlight-200/20 text-xs mt-8 font-light italic">
                        Your dream will echo in eternity.
                    </p>
                </motion.div>
            </main>
        </div>
    );
};

export default ComposeDreamPage;
