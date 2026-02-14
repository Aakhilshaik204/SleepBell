import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sleepbell';

async function fixIndexes() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const collection = mongoose.connection.collection('users');

        // List indexes to confirm
        const indexes = await collection.indexes();
        const indexNames = indexes.map(i => i.name);
        console.log('Current Indexes:', indexNames);

        // Check for nightName_1
        if (indexes.some(i => i.name === 'nightName_1')) {
            console.log('Dropping index: nightName_1...');
            await collection.dropIndex('nightName_1');
            console.log('Index dropped successfully.');
        } else {
            console.log('Index nightName_1 not found. Check if it was already removed.');
        }

    } catch (error) {
        console.error('Error fixing indexes:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected');
    }
}

fixIndexes();
