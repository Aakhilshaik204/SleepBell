const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const dreamRoutes = require('./routes/dreams');
const whisperRoutes = require('./routes/whispers');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increase limit for avatar upload

// Routes
app.use('/api/dreams', dreamRoutes);
app.use('/api/whispers', whisperRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('SleepBell API is Awake');
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
