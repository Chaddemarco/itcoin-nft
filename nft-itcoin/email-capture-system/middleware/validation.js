const { body, validationResult } = require('express-validator');

// Middleware for validating email
const validateEmail = [
    // Validate and sanitize email field
    body('email')
        .trim()
        .isEmail().withMessage('Please enter a valid email address')
        .normalizeEmail({ gmail_remove_dots: false }) // Normalize email but don't remove dots from Gmail addresses
        .toLowerCase(),
    
    // Check for validation errors
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false, 
                errors: errors.array().map(err => ({ 
                    field: err.param,
                    message: err.msg 
                }))
            });
        }
        next();
    }
];

// Rate limiting check middleware (can be customized based on needs)
const checkRateLimit = (req, res, next) => {
    // The actual rate limiting is handled by express-rate-limit
    // This middleware can be used for additional custom rate limit checks
    // For example, checking if a specific IP has been flagged for abuse
    
    // For now, we'll just pass through as express-rate-limit will handle the basic rate limiting
    next();
};

module.exports = {
    validateEmail,
    checkRateLimit
};
