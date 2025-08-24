# Secure Email Capture System

A secure email capture system for the NFT ITCoin website, designed to collect and store email addresses securely.

## Overview

This system provides a secure way to capture email addresses from users who want to subscribe to the NFT ITCoin newsletter. It includes:

- A frontend form integrated into the existing website
- A secure backend API for processing and storing emails
- MongoDB database integration for data storage
- Security features including validation, rate limiting, and HTTPS

## Features

- **Secure Email Submission**: HTTPS-only form submission with client and server-side validation
- **Rate Limiting**: Prevents abuse by limiting submission attempts
- **Data Validation**: Ensures only valid email addresses are stored
- **Error Handling**: Proper error responses and user feedback
- **MongoDB Integration**: Secure storage of email addresses
- **Duplicate Prevention**: Checks for existing emails to prevent duplicates

## Project Structure

```
email-capture-system/
├── config/
│   └── database.js       # MongoDB connection configuration
├── middleware/
│   └── validation.js     # Input validation middleware
├── models/
│   └── email.js          # MongoDB email schema
├── routes/
│   └── email.js          # API routes for email submission
├── .env                  # Environment variables (not in version control)
├── .gitignore            # Git ignore file
├── caddy-config-example  # Example Caddy server configuration
├── DEPLOYMENT.md         # Deployment instructions
├── package.json          # Node.js dependencies
├── README.md             # Project documentation
└── server.js             # Main application file
```

## Frontend Integration

The email capture form is integrated into the existing NFT ITCoin website in the footer section. The form includes:

- Email input field with validation
- Submit button
- Success/error message display
- Client-side validation before submission

## Backend API

The backend API provides:

- `/api/submit-email` endpoint for email submissions
- Input validation and sanitization
- Rate limiting to prevent abuse
- Secure MongoDB connection for data storage
- Proper error handling and responses

## Security Features

- HTTPS for all communications
- Input validation on both client and server side
- Rate limiting to prevent abuse
- Secure headers with Helmet
- CORS configuration for security
- MongoDB validation and sanitization

## Development Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   cd email-capture-system
   npm install
   ```
3. Create a `.env` file based on the provided example
4. Start MongoDB locally or configure a remote connection
5. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## API Documentation

### Submit Email

**Endpoint**: `/api/submit-email`

**Method**: POST

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

**Success Response**:
```json
{
  "success": true,
  "message": "Email saved successfully!"
}
```

**Error Responses**:

- Invalid Email:
  ```json
  {
    "success": false,
    "errors": [
      {
        "field": "email",
        "message": "Please enter a valid email address"
      }
    ]
  }
  ```

- Duplicate Email:
  ```json
  {
    "success": false,
    "message": "This email is already subscribed"
  }
  ```

- Rate Limit Exceeded:
  ```json
  {
    "success": false,
    "message": "Too many requests from this IP, please try again after 15 minutes"
  }
  ```

## License

Proprietary - All rights reserved.

## Contact

For questions or support, contact the NFT ITCoin team.
