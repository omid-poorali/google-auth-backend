import crypto from 'crypto';
import jwt,{SignOptions} from 'jsonwebtoken';
import { UserInfo, TokenPayload } from '../types';

/**
 * Get JWT secret from environment or generate a secure one
 */
export const getJwtSecret = (): string => {
  return process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');
};

/**
 * Generate a random state for OAuth flow
 */
export const generateState = (): string => {
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Create a JWT token from user info
 * @param user User information
 * @param expiresIn Token expiration time
 */
export const createToken = (user: UserInfo, expiresIn:  SignOptions["expiresIn"] = '7d'): string => {
  return jwt.sign(user, getJwtSecret(), { expiresIn });
};

/**
 * Verify a JWT token
 * @param token JWT token
 */
export const verifyToken = (token: string): TokenPayload => {
  return jwt.verify(token, getJwtSecret()) as TokenPayload;
}; 