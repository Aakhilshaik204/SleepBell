import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing profile
        const storedProfile = localStorage.getItem('sleepbell_user');
        if (storedProfile) {
            setProfile(JSON.parse(storedProfile));
        }
        setLoading(false);
    }, []);

    // Heartbeat logic
    useEffect(() => {
        if (!profile?._id) return;

        const sendHeartbeat = () => {
            api.sendHeartbeat(profile._id).catch(err => console.error("Heartbeat failed", err));
        };

        sendHeartbeat(); // Send immediately on load
        const interval = setInterval(sendHeartbeat, 60000); // Send every minute

        return () => clearInterval(interval);
    }, [profile]);

    const login = (userData) => {
        localStorage.setItem('sleepbell_user', JSON.stringify(userData));
        setProfile(userData);
    };

    const logout = () => {
        localStorage.removeItem('sleepbell_user');
        setProfile(null);
    };

    const updateProfile = (updatedData) => {
        // Merge with existing profile to keep other fields like joinedAt
        const newProfile = { ...profile, ...updatedData };
        localStorage.setItem('sleepbell_user', JSON.stringify(newProfile));
        setProfile(newProfile);
    };

    const value = {
        profile,
        loading,
        currentUser: profile, // Alias for compatibility
        login,
        logout,
        updateProfile
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
