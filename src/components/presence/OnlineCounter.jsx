import { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
import { api } from '../../services/api';

const OnlineCounter = () => {
    const [count, setCount] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCount = async () => {
            try {
                const data = await api.getOnlineCount();
                setCount(data.count || 1);
            } catch (error) {
                console.error("Failed to fetch online count", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCount();
        const interval = setInterval(fetchCount, 10000); // Poll every 10s
        return () => clearInterval(interval);
    }, []);

    if (loading) return null;

    return (
        <div className="flex items-center gap-2 text-starlight-200/40 text-xs font-mono">
            <Users size={12} />
            <span>{count} {count === 1 ? 'Wanderer' : 'Wanderers'} {count === 1 ? 'is' : 'are'} online</span>
            <span className="w-1.5 h-1.5 bg-green-500/50 rounded-full animate-pulse ml-1"></span>
        </div>
    );
};

export default OnlineCounter;
