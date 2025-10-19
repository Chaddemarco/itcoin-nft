# GitHub Copilot Instructions for IT KiDs NFT

## Project Overview

This repository contains the IT KiDs NFT project - an exclusive NFT collection on Solana blockchain inspired by street art and digital culture. The project consists of:

1. **Frontend**: A static HTML landing page (`index.html`) built with Tailwind CSS
2. **Backend**: Node.js/Express email capture system for newsletter subscriptions
3. **Database**: MongoDB for storing email addresses

## Technology Stack

- **Frontend**: HTML, Tailwind CSS (via CDN), Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Security**: Helmet, CORS, express-rate-limit, express-validator
- **Deployment**: Caddy server for reverse proxy and HTTPS

## Project Structure

```
itcoin-nft/
├── index.html                    # Main landing page
├── images/                       # Static assets
├── email-capture-system/         # Backend API
│   ├── config/                   # Database configuration
│   ├── middleware/               # Express middleware (validation, etc.)
│   ├── models/                   # MongoDB models
│   ├── routes/                   # API route handlers
│   ├── server.js                 # Main application entry point
│   └── package.json              # Node.js dependencies
└── .github/                      # GitHub configuration
```

## Coding Standards & Best Practices

### General Guidelines

- Write clean, readable, and maintainable code
- Follow existing code patterns and conventions in the repository
- Keep functions small and focused on a single responsibility
- Add meaningful comments only when necessary to explain complex logic

### JavaScript/Node.js Standards

- Use `const` and `let` instead of `var`
- Use arrow functions for callbacks and functional operations
- Follow async/await patterns for asynchronous operations
- Use template literals for string interpolation
- Handle errors properly with try-catch blocks
- Always validate and sanitize user inputs

### Security Best Practices

- **Never commit sensitive data**: Environment variables (`.env` files) should never be committed
- **Input Validation**: Always validate and sanitize user inputs on both client and server side
- **Rate Limiting**: Implement rate limiting on all public endpoints to prevent abuse
- **HTTPS Only**: All production endpoints must use HTTPS
- **Secure Headers**: Use Helmet.js to set secure HTTP headers
- **CORS Configuration**: Properly configure CORS to only allow trusted origins
- **MongoDB Security**: Use Mongoose schema validation and sanitization

### API Development

- RESTful endpoint naming conventions: `/api/resource-name`
- Use appropriate HTTP methods (GET, POST, PUT, DELETE)
- Return consistent JSON response structures with `success` field
- Include proper HTTP status codes (200, 201, 400, 404, 500, etc.)
- Implement comprehensive error handling
- Use express-validator for input validation

### Frontend Development

- Use semantic HTML5 elements
- Ensure responsive design (mobile-first approach)
- Use Tailwind CSS utility classes following the project's custom configuration
- Keep inline JavaScript minimal; prefer external scripts for complex logic
- Implement proper form validation before submission
- Provide clear user feedback for form submissions (success/error messages)

### MongoDB/Mongoose

- Define clear schemas with validation rules
- Use appropriate Mongoose schema types and validators
- Implement unique indexes for fields like email addresses
- Handle database connection errors gracefully
- Use environment variables for database connection strings

## Development Workflow

### Setting Up Development Environment

1. Clone the repository
2. For backend development:
   ```bash
   cd email-capture-system
   npm install
   ```
3. Create `.env` file with required environment variables
4. Start development server:
   ```bash
   npm run dev
   ```

### Testing

- Test all API endpoints manually before committing
- Verify rate limiting works correctly
- Test error handling scenarios
- Ensure database operations work as expected
- Check CORS configuration for different origins

### Deployment

- Follow instructions in `email-capture-system/DEPLOYMENT.md`
- Use Caddy server configuration examples provided in the repository
- Ensure all environment variables are properly set in production
- Verify HTTPS is working correctly
- Test production builds thoroughly

## Common Tasks & Patterns

### Adding a New API Endpoint

1. Create or update route handler in `email-capture-system/routes/`
2. Add input validation using express-validator
3. Implement rate limiting if needed
4. Add proper error handling
5. Update API documentation in README if applicable

### Modifying Database Schema

1. Update Mongoose model in `email-capture-system/models/`
2. Add appropriate validation rules
3. Consider migration strategy for existing data
4. Test thoroughly before deploying

### Frontend Changes

1. Maintain existing Tailwind CSS configuration
2. Keep design consistent with current aesthetic
3. Ensure mobile responsiveness
4. Test across different browsers

## Environment Variables

The following environment variables are required for the email capture system:

- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

## Important Files to Review

When making changes, always review these files for context:

- `email-capture-system/server.js` - Main application configuration
- `email-capture-system/routes/email.js` - Email submission endpoint
- `email-capture-system/models/email.js` - Email schema
- `email-capture-system/middleware/validation.js` - Validation rules
- `index.html` - Frontend implementation

## Notes for AI Assistants

- Always prioritize security when making changes
- Maintain backward compatibility unless explicitly asked to make breaking changes
- Follow the existing project structure and patterns
- Don't add unnecessary dependencies
- Keep the codebase simple and maintainable
- When in doubt about security or best practices, ask for clarification
