# Authentication Backend Service

A secure authentication service using Google OAuth and JWT tokens.

## Security Features

- Rate limiting to prevent brute force attacks
- CORS protection
- Secure cookie handling
- JWT token-based authentication
- Input validation and sanitization
- Error handling
- No sensitive data exposure

## Prerequisites

- Node.js (v14 or higher)
- Google OAuth credentials

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the following variables:
     - `GOOGLE_CLIENT_ID`: Your Google OAuth client ID
     - `GOOGLE_CLIENT_SECRET`: Your Google OAuth client secret
     - `JWT_SECRET`: A secure random string for JWT signing
     - `FRONTEND_URL`: Your frontend application URL

3. Set up Google OAuth:
   - Go to Google Cloud Console
   - Create a new project or select existing one
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: `http://localhost:3000/api/auth/google/callback`

## Running the Service

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

- `GET /api/auth/google` - Initiates Google OAuth flow
- `GET /api/auth/google/callback` - Google OAuth callback
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/verify` - Verify JWT token

## Security Considerations

1. Always use HTTPS in production
2. Keep your JWT_SECRET secure and complex
3. Regularly rotate your Google OAuth credentials
4. Monitor rate limiting and adjust as needed
5. Implement proper error logging
6. Keep dependencies updated

## Frontend Integration

The service is designed to work with the provided frontend authentication system. Make sure to:

1. Set the correct `FRONTEND_URL` in the backend
2. Configure CORS settings if needed
3. Handle token storage securely in the frontend
4. Implement proper error handling 