const express = require('express');
const router = express.Router();
const Dream = require('../models/Dream');
const Comment = require('../models/Comment');

// GET all dreams
router.get('/', async (req, res) => {
    try {
        const dreams = await Dream.find()
            .populate('author', 'username avatar nightName')
            .sort({ timestamp: -1 })
            .limit(50);
        res.json(dreams);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new dream
router.post('/', async (req, res) => {
    const dream = new Dream({
        content: req.body.content,
        authorName: req.body.authorName,
        authorUid: req.body.authorUid,
        author: req.body.author,
        mediaUrl: req.body.mediaUrl,
        mediaType: req.body.mediaType
    });

    try {
        const newDream = await dream.save();
        res.status(201).json(newDream);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PATCH resonate with a dream
router.patch('/:id/resonate', async (req, res) => {
    try {
        const dream = await Dream.findById(req.params.id);
        if (!dream) return res.status(404).json({ message: 'Dream not found' });

        dream.resonates += 1;
        const updatedDream = await dream.save();
        res.json(updatedDream);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET comments for a dream
router.get('/:id/comments', async (req, res) => {
    try {
        const comments = await Comment.find({ dreamId: req.params.id }).sort({ timestamp: 1 });
        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a comment on a dream
router.post('/:id/comments', async (req, res) => {
    const comment = new Comment({
        text: req.body.text,
        authorName: req.body.authorName,
        authorAvatar: req.body.authorAvatar,
        dreamId: req.params.id
    });

    try {
        const newComment = await comment.save();

        // Update Dream comment count
        await Dream.findByIdAndUpdate(req.params.id, { $inc: { commentCount: 1 } });

        res.status(201).json(newComment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// POST save a dream (Mock implementation for now)
router.post('/:id/save', async (req, res) => {
    // In a real app, we would add this dream ID to the user's 'savedDreams' array.
    res.json({ message: 'Dream saved' });
});

module.exports = router;
