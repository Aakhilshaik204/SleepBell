const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Dream = require('../models/Dream');

// Get Online User Count
router.get('/online', async (req, res) => {
    try {
        // Count users active in the last 5 minutes
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
        const count = await User.countDocuments({ lastActive: { $gte: fiveMinutesAgo } });
        // Ensure at least 1 (the requester)
        const finalCount = Math.max(1, count);
        res.json({ count: finalCount });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Heartbeat: Update User Last Active
router.post('/heartbeat', async (req, res) => {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ message: 'User ID required' });

    try {
        await User.findByIdAndUpdate(userId, { lastActive: Date.now() });
        res.sendStatus(200);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get User Profile by ID (or Username if we implemented that lookup)
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .populate('friends', 'username avatar nightName')
            .populate({
                path: 'favorites',
                populate: { path: 'author', select: 'username avatar nightName' }
            });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Fetch user's dreams
        const dreams = await Dream.find({ authorName: user.username }).sort({ timestamp: -1 });

        res.json({
            user,
            dreams
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Connect/Follow a user
router.post('/:id/connect', async (req, res) => {
    const { currentUserId } = req.body; // In a real app, get from session/token
    const targetUserId = req.params.id;

    if (currentUserId === targetUserId) {
        return res.status(400).json({ message: "Cannot connect with yourself" });
    }

    try {
        const currentUser = await User.findById(currentUserId);
        const targetUser = await User.findById(targetUserId);

        if (!currentUser || !targetUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check if already connected
        if (!currentUser.friends.includes(targetUserId)) {
            currentUser.friends.push(targetUserId);
            await currentUser.save();
        }

        // Mutual connection? For now let's just make it a follow/connect one-way or two-way depending on reqs.
        // Let's make it two-way for "Friends"
        if (!targetUser.friends.includes(currentUserId)) {
            targetUser.friends.push(currentUserId);
            await targetUser.save();
        }

        res.json({ message: 'Connected successfully', friends: currentUser.friends });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
