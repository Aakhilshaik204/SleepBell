const API_URL = 'http://localhost:5000/api';

export const api = {
    // Dreams
    getDreams: async () => {
        const res = await fetch(`${API_URL}/dreams`);
        return res.json();
    },
    postDream: async (dreamData) => {
        const res = await fetch(`${API_URL}/dreams`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dreamData),
        });
        if (!res.ok) throw new Error('Failed to post dream');
        return res.json();
    },
    resonateDream: async (id) => {
        const res = await fetch(`${API_URL}/dreams/${id}/resonate`, {
            method: 'PATCH',
        });
        if (!res.ok) throw new Error('Failed to resonate');
        return res.json();
    },
    // Comments
    getComments: async (dreamId) => {
        const res = await fetch(`${API_URL}/dreams/${dreamId}/comments`);
        if (!res.ok) return []; // Return empty if not implemented yet
        return res.json();
    },
    postComment: async (dreamId, commentData) => {
        const res = await fetch(`${API_URL}/dreams/${dreamId}/comments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(commentData),
        });
        if (!res.ok) throw new Error('Failed to post comment');
        return res.json();
    },
    // Favorites
    saveDream: async (dreamId) => {
        // We need userId. For now, let's assume the component passes it or we get it from local storage?
        // api.js doesn't access context. Best to pass it as arg, or get from localStorage.
        const stored = localStorage.getItem('sleepbell_user');
        const userId = stored ? JSON.parse(stored)._id : null;

        const res = await fetch(`${API_URL}/dreams/${dreamId}/save`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId }),
        });
        if (!res.ok) throw new Error('Failed to save dream');
        return res.json();
    },

    // Whispers
    getWhispers: async () => {
        const res = await fetch(`${API_URL}/whispers`);
        return res.json();
    },
    postWhisper: async (whisperData) => {
        const res = await fetch(`${API_URL}/whispers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(whisperData),
        });
        if (!res.ok) throw new Error('Failed to whisper');
        return res.json();
    },

    // Auth
    register: async (userData) => {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Registration failed');
        return data;
    },
    login: async (email) => {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error('Login failed');
        return res.json();
    },
    updateProfile: async (userData) => {
        const res = await fetch(`${API_URL}/auth/me`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
        });
        if (!res.ok) throw new Error('Failed to update profile');
        return res.json();
    },

    // Users
    getUserProfile: async (userId) => {
        const res = await fetch(`${API_URL}/users/${userId}`);
        if (!res.ok) throw new Error('Failed to load profile');
        return res.json();
    },
    connectUser: async (targetUserId, currentUserId) => {
        const res = await fetch(`${API_URL}/users/${targetUserId}/connect`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentUserId }),
        });
        if (!res.ok) throw new Error('Failed to connect');
        return res.json();
    },

    // Presence
    getOnlineCount: async () => {
        const res = await fetch(`${API_URL}/users/online`);
        if (!res.ok) return { count: 1 };
        return res.json();
    },
    sendHeartbeat: async (userId) => {
        await fetch(`${API_URL}/users/heartbeat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId }),
        });
    }
};
