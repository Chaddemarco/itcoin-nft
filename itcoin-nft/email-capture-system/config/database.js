const mongoose = require('mongoose');
require('dotenv').config();

// MongoDB connection URI
// In production, this should be stored in an environment variable
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/email_capture';

// MongoDB connection options
const options = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    ssl: process.env.NODE_ENV === 'production', // Use SSL in production
    sslValidate: process.env.NODE_ENV === 'production',
    retryWrites: true,
};

// Connect to MongoDB
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(MONGODB_URI, options);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
};

// Handle connection errors after initial connection
mongoose.connection.on('error', (err) => {
    console.error(`MongoDB connection error: ${err}`);
});

// Handle when the connection is disconnected
mongoose.connection.on('disconnected', () => {
    console.log('MongoDB disconnected');
});

// If Node process ends, close the MongoDB connection
process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('MongoDB connection closed due to app termination');
    process.exit(0);
});

module.exports = connectDB;
