const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const Email = require('../models/email');
const { validateEmail, checkRateLimit } = require('../middleware/validation');

// Rate limiting middleware
// Limit each IP to 5 requests per 15 minutes for email submissions
const emailLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 requests per windowMs
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again after 15 minutes'
    },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

// Route for submitting an email
router.post('/submit-email', emailLimiter, checkRateLimit, validateEmail, async (req, res) => {
    try {
        const { email } = req.body;
        
        // Check if email already exists
        const existingEmail = await Email.findOne({ email });
        if (existingEmail) {
            return res.status(400).json({
                success: false,
                message: 'This email is already subscribed'
            });
        }
        
        // Create new email entry
        const newEmail = new Email({ email });
        await newEmail.save();
        
        // Return success response
        return res.status(200).json({
            success: true,
            message: 'Email saved successfully!'
        });
    } catch (error) {
        console.error(`Error saving email: ${error.message}`);
        
        // Handle duplicate key error (if unique index fails)
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'This email is already subscribed'
            });
        }
        
        // Handle other errors
        return res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
});

// Optional: Route for admin to get all emails (should be protected)
// This would typically require authentication middleware
/*
router.get('/admin/emails', async (req, res) => {
    try {
        const emails = await Email.find().sort({ date: -1 });
        return res.status(200).json({
            success: true,
            count: emails.length,
            data: emails
        });
    } catch (error) {
        console.error(`Error fetching emails: ${error.message}`);
        return res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
});
*/

module.exports = router;
