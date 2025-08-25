const mongoose = require('mongoose');

// Email Schema
const emailSchema = new mongoose.Schema({
    email: { 
        type: String, 
        required: true, 
        unique: true,
        trim: true,
        lowercase: true
    },
    date: { 
        type: Date, 
        default: Date.now 
    },
    // Optional: Add more fields as needed
    // name: { type: String },
    // subscribed: { type: Boolean, default: true },
    // source: { type: String },
    // ipAddress: { type: String }
});

// Create a text index on the email field for faster searches
emailSchema.index({ email: 1 });

// Add validation for email format
emailSchema.path('email').validate(function(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}, 'Invalid email format');

const Email = mongoose.model('Email', emailSchema);

module.exports = Email;
