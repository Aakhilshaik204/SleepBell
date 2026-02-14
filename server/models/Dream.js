const mongoose = require('mongoose');

const DreamSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
        trim: true,
        maxlength: 5000
    },
    authorName: {
        type: String,
        required: true
    },
    // We keep authorUid for potential future use or backward compatibility
    authorUid: {
        type: String,
        required: false
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    resonates: {
        type: Number,
        default: 0
    },
    commentCount: {
        type: Number,
        default: 0
    },
    mediaUrl: {
        type: String, // Base64 or URL
        required: false
    },
    mediaType: {
        type: String, // 'image' or 'video'
        enum: ['image', 'video', null],
        default: null
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Dream', DreamSchema);
