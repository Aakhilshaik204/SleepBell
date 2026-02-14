import { useState, useEffect } from 'react';
import { isNightTime } from '../utils/timeUtils';
import { Moon, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import OnlineCounter from '../components/presence/OnlineCounter';
import WhisperChat from '../components/presence/WhisperChat';
import { useAuth } from '../contexts/AuthContext';

const Layout = ({ children }) => {
    const [isOpen, setIsOpen] = useState(isNightTime());
    const location = useLocation();
    const { currentUser, profile } = useAuth(); // Access auth state

    // Check time every minute to auto-lock/unlock
    useEffect(() => {
        const interval = setInterval(() => {
            setIsOpen(isNightTime());
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    if (!isOpen) {
        return (
            <div className="min-h-screen bg-starlight-100 flex flex-col items-center justify-center text-night-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-starlight-100 to-blue-50 opacity-50"></div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="z-10 text-center px-6 max-w-lg"
                >
                    <div className="mb-6 flex justify-center text-gold-400">
                        <Moon size={64} className="fill-current opacity-20" />
                    </div>
                    <h1 className="text-4xl font-display font-bold mb-4 text-night-800">
                        SleepBell is Asleep
                    </h1>
                    <p className="text-lg text-night-700/70 font-light leading-relaxed">
                        The sanctuary opens its doors only when the world quiets down.
                        <br />
                        Return between <strong className="font-medium text-night-900">9:00 PM</strong> and <strong className="font-medium text-night-900">3:00 AM</strong>.
                    </p>

                    <div className="mt-12 text-sm text-night-400 font-mono tracking-widest uppercase">
                        See you tonight
                    </div>
                </motion.div>
            </div>
        );
    }

    // Determine if user is logged in
    const isLoggedIn = !!profile || !!currentUser;

    return (
        <div className="min-h-screen bg-night-950 text-starlight-200 font-sans selection:bg-gold-500/30 selection:text-gold-300">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(20,32,61,0.4),transparent_70%)]"></div>
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm border-b border-white/5 bg-night-900/10">
                <Link to="/" className="flex items-center gap-2 text-gold-300 font-display font-bold text-xl tracking-tight transition-opacity hover:opacity-80">
                    <Moon size={20} className="fill-gold-300" />
                    <span>SleepBell</span>
                </Link>
                <div className="flex items-center gap-6 text-sm font-light text-starlight-200/60">
                    {/* Protected Links */}
                    {isLoggedIn && (
                        <>
                            <Link to="/dream-wall" className={`hover:text-gold-300 transition-colors ${location.pathname === '/dream-wall' ? 'text-gold-300' : ''}`}>
                                Dream Wall
                            </Link>
                            <Link to="/museum" className={`hover:text-gold-300 transition-colors ${location.pathname === '/museum' ? 'text-gold-300' : ''}`}>
                                Museum
                            </Link>
                            <Link to="/library" className={`hover:text-gold-300 transition-colors ${location.pathname === '/library' ? 'text-gold-300' : ''}`}>
                                Library
                            </Link>
                        </>
                    )}
                </div>
                <OnlineCounter />
            </nav>

            <main className="relative z-10 pt-20">
                {children}
            </main>

            <WhisperChat />
        </div>
    );
};

export default Layout;
