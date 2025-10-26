import express, { Request, Response } from 'express';
import { google } from 'googleapis';
import { authenticate, AuthRequest } from '../middleware/auth';
import { UserInfo } from '../types';
import { generateState, createToken, verifyToken } from '../utils/security';
import config from '../config';

const router = express.Router();

// Google OAuth client
const oauth2Client = new google.auth.OAuth2(
  config.googleClientId,
  config.googleClientSecret,
  config.callbackUrl
);

// Initiate Google OAuth flow
router.get('/google', (req: Request, res: Response) => {
  const scopes = [
    'https://www.googleapis.com/auth/userinfo.email',
    'https://www.googleapis.com/auth/userinfo.profile'
  ];

  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    state: generateState()
  });

  res.redirect(authUrl);
});

// Handle Google OAuth callback
router.get('/google/callback', async (req: Request, res: Response) => {
  try {
    const { code } = req.query;

    if (typeof code !== 'string') {
      return res.status(400).json({ error: 'Invalid authorization code' });
    }

    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    const oauth2 = google.oauth2({ version: 'v2', auth: oauth2Client });
    const { data } = await oauth2.userinfo.get();

    // Create JWT token
    const userInfo: UserInfo = {
      id: data.id as string,
      email: data.email as string,
      name: data.name as string,
      picture: data.picture as string
    };

    const token = createToken(userInfo);

    // Send token to frontend
    res.send(`
      <script>
        window.opener.postMessage(
          { type: 'auth_success', token: '${token}' },
          '${config.frontendUrl}'
        );
        window.close();
      </script>
    `);
  } catch (error) {
    console.error('Auth error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

// Get current user
router.get('/me', authenticate, (req: AuthRequest, res: Response) => {
  res.json(req.user);
});

// Logout user
router.post('/logout', (req: Request, res: Response) => {
  res.json({ message: 'Logged out successfully' });
});

// Verify token
router.post('/verify', (req: Request, res: Response) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ error: 'No token provided' });
    }

    const decoded = verifyToken(token);
    res.json({ valid: true, user: decoded });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

export default router; 