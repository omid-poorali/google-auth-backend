import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

interface Config {
  port: number;
  frontendUrl: string;
  googleClientId: string;
  googleClientSecret: string;
  jwtSecret?: string;
  callbackUrl: string;
}

const config: Config = {
  port: parseInt(process.env.PORT || '3001', 10),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  googleClientId: process.env.GOOGLE_CLIENT_ID || '',
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
  jwtSecret: process.env.JWT_SECRET,
  get callbackUrl() {
    return `http://localhost:3001/api/auth/google/callback`;
  }
};

// Validate required config
if (!config.googleClientId || !config.googleClientSecret) {
  console.warn('Warning: Google OAuth credentials not set. Authentication will not work properly.');
}

export default config; 