import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const artifacts = [
    { id: 1, title: "The Timekeeper's Watch", year: "1892", description: "A golden pocket watch that stopped exactly at midnight.", image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=400" },
    { id: 2, title: "Letter from the Sea", year: "1924", description: "A handwritten letter found in a bottle, ink faded but legible.", image: "https://images.unsplash.com/photo-1576776766487-7598822607e4?auto=format&fit=crop&q=80&w=400" },
    { id: 3, title: "Dusty Gramophone", year: "1940", description: "Still plays a faint melody of a forgotten waltz.", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&q=80&w=400" },
    { id: 4, title: "Stargazer's Lantern", year: "1905", description: "Used by astronomers to chart the constellations without light pollution.", image: "https://images.unsplash.com/photo-1542372338-G5188f557342?auto=format&fit=crop&q=80&w=400" },
    { id: 5, title: "Old Typewriter", year: "1933", description: "Every key press sounds like a heartbeat.", image: "https://images.unsplash.com/photo-1520352823747-27f26f4c1435?auto=format&fit=crop&q=80&w=400" },
    { id: 6, title: "Velvet Armchair", year: "1880", description: "Perfect for reading ghost stories by the fire.", image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=400" },
];

const Museum = () => {
    const [selectedArtifact, setSelectedArtifact] = useState(null);

    return (
        <div className="container mx-auto px-4 py-8 pb-32">
            <h2 className="text-3xl font-display font-bold text-starlight-100 mb-2">Night Museum</h2>
            <p className="text-starlight-200/50 font-light mb-12">
                Touch the artifacts of the past. They remember.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {artifacts.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setSelectedArtifact(item)}
                        className="group relative cursor-pointer aspect-square bg-night-800 rounded-xl overflow-hidden border border-white/5 hover:border-gold-500/30 transition-colors"
                    >
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-transparent to-transparent opacity-80"></div>
                        <div className="absolute bottom-0 left-0 p-4">
                            <span className="text-gold-300 text-xs font-mono mb-1 block">{item.year}</span>
                            <h3 className="text-starlight-100 font-display text-sm group-hover:text-gold-200 transition-colors">{item.title}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedArtifact && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night-950/90 backdrop-blur-md"
                        onClick={() => setSelectedArtifact(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-night-800 border border-white/10 rounded-2xl overflow-hidden max-w-2xl w-full flex flex-col md:flex-row shadow-2xl"
                        >
                            <div className="w-full md:w-1/2 h-64 md:h-auto bg-black">
                                <img src={selectedArtifact.image} alt={selectedArtifact.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="p-8 flex-1 flex flex-col justify-center relative">
                                <button onClick={() => setSelectedArtifact(null)} className="absolute top-4 right-4 text-white/50 hover:text-white">
                                    <X size={24} />
                                </button>
                                <span className="text-gold-400 font-mono text-sm mb-2">{selectedArtifact.year}</span>
                                <h3 className="text-2xl font-display font-bold text-starlight-100 mb-4">{selectedArtifact.title}</h3>
                                <p className="text-starlight-200/80 font-light leading-relaxed">
                                    {selectedArtifact.description}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Museum;
