import { motion } from 'framer-motion';
import { ArrowLeft, Landmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MuseumPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-night-900 text-starlight-100 p-8 pt-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.05),transparent_50%)] pointer-events-none" />

            <header className="flex items-center gap-4 mb-12 relative z-10">
                <button
                    onClick={() => navigate('/dream-wall')}
                    className="p-2 hover:bg-white/5 rounded-full transition-colors"
                >
                    <ArrowLeft size={24} className="text-starlight-200" />
                </button>
                <h1 className="text-3xl font-display font-light text-gold-300 flex items-center gap-3">
                    <Landmark size={28} />
                    The Museum of Sleep
                </h1>
            </header>

            <main className="flex flex-col items-center justify-center min-h-[60vh] text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-xl p-8 border border-white/10 bg-night-800/50 backdrop-blur-md rounded-2xl shadow-2xl"
                >
                    <div className="w-16 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mb-6 opacity-50" />
                    <p className="text-xl font-serif italic text-starlight-100 mb-4">
                        "Here lie the dreams of ages past, preserved in amber."
                    </p>
                    <p className="text-starlight-200/50 font-light">
                        The curators are currently cataloging the exhibits.
                        Come back when the stars align differently.
                    </p>
                    <div className="mt-8 text-xs font-mono text-gold-500/40 uppercase tracking-[0.2em]">
                        Exhibit Under Construction
                    </div>
                </motion.div>
            </main>
        </div>
    );
};

export default MuseumPage;
