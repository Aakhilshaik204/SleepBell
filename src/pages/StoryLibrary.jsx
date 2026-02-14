import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

const stories = [
    { id: 1, title: "The Star Keeper", author: "Folk Tale", duration: "5 min", preview: "Long ago, before the cities shone brighter than the sky..." },
    { id: 2, title: "Rain on the Window", author: "Ambient Text", duration: "3 min", preview: "The droplets trace paths down the glass, like tears of the clouds..." },
    { id: 3, title: "The Midnight Train", author: "Urban Legend", duration: "8 min", preview: "It only arrives when you aren't looking for a destination..." },
    { id: 4, title: "Moonlight Sonata", author: "History", duration: "6 min", preview: "Beethoven sat by the piano, feeling the vibrations of the night..." },
];

const StoryLibrary = () => {
    const [selectedStory, setSelectedStory] = useState(null);

    return (
        <div className="container mx-auto px-4 py-8 pb-32">
            <h2 className="text-3xl font-display font-bold text-starlight-100 mb-2">Night Library</h2>
            <p className="text-starlight-200/50 font-light mb-12">
                Tales to drift asleep to.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {stories.map((story, index) => (
                    <motion.div
                        key={story.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setSelectedStory(story)}
                        className="p-6 bg-night-800/50 border border-white/5 rounded-xl hover:bg-night-800 block cursor-pointer group transition-colors"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-gold-500/10 text-gold-300 rounded-lg group-hover:bg-gold-500/20 transition-colors">
                                <BookOpen size={20} />
                            </div>
                            <span className="text-xs font-mono text-starlight-200/30">{story.duration}</span>
                        </div>

                        <h3 className="text-xl font-display font-medium text-starlight-100 mb-2 group-hover:text-gold-200 transition-colors">{story.title}</h3>
                        <p className="text-sm text-starlight-200/60 font-light mb-4 line-clamp-2">
                            {story.preview}
                        </p>

                        <span className="text-xs text-gold-300/50 uppercase tracking-widest">{story.author}</span>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedStory && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night-950/95 backdrop-blur-md"
                        onClick={() => setSelectedStory(null)}
                    >
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-night-900 border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl relative scrollbar-thin scrollbar-thumb-gold-500/20"
                        >
                            <h2 className="text-3xl font-display font-bold text-starlight-100 mb-2 text-center">{selectedStory.title}</h2>
                            <div className="flex justify-center gap-4 text-xs text-gold-300/50 uppercase tracking-widest mb-8 font-mono">
                                <span>{selectedStory.author}</span>
                                <span>•</span>
                                <span>{selectedStory.duration}</span>
                            </div>

                            <div className="prose prose-invert prose-lg mx-auto font-light leading-loose text-starlight-200/80">
                                <p className="first-letter:text-5xl first-letter:font-display first-letter:text-gold-400 first-letter:float-left first-letter:mr-3">
                                    {selectedStory.preview} {selectedStory.preview} {selectedStory.preview}
                                </p>
                                <p>
                                    The shadows lengthened as the moon rose higher, casting silvery beams across the silent floor.
                                    Somewhere in the distance, a nightingale sang its solitary song, a melody of longing and peace.
                                </p>
                                <p>
                                    "Rest now," the wind seemed to whisper, "for the night is long and full of dreams."
                                </p>
                                <p className="text-center mt-12 text-sm opacity-50">~ The End ~</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default StoryLibrary;
