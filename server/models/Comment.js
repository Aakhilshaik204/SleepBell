const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
        trim: true,
        maxlength: 280
    },
    authorName: {
        type: String,
        required: true
    },
    authorAvatar: {
        type: String
    },
    dreamId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Dream',
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Comment', CommentSchema);
