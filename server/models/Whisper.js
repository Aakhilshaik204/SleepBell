const mongoose = require('mongoose');

const WhisperSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
        trim: true,
        maxlength: 280
    },
    author: {
        type: String,
        default: 'Shadow'
    },
    authorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    timestamp: {
        type: Date,
        default: Date.now,
        expires: 3600 // Auto-delete after 1 hour (TTL)
    }
});

module.exports = mongoose.model('Whisper', WhisperSchema);
