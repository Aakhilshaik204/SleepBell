const express = require('express');
const router = express.Router();
const Whisper = require('../models/Whisper');

// GET recent whispers
router.get('/', async (req, res) => {
    try {
        const whispers = await Whisper.find().sort({ timestamp: 1 }).limit(50);
        res.json(whispers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new whisper
router.post('/', async (req, res) => {
    const whisper = new Whisper({
        text: req.body.text,
        author: req.body.author,
        authorId: req.body.authorId
    });

    try {
        const newWhisper = await whisper.save();
        res.status(201).json(newWhisper);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
