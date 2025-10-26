import { Request, Response, NextFunction } from 'express';
import { UserRequest } from '../types';

/**
 * Rate limiting middleware to prevent brute force attacks
 * @param windowMs Time window in milliseconds
 * @param max Maximum number of requests per window
 */
export const rateLimit = (windowMs: number = 15 * 60 * 1000, max: number = 100) => {
  const requests = new Map<string, UserRequest>();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || '';
    const now = Date.now();

    // Clean old requests
    for (const [key, value] of requests.entries()) {
      if (now - value.timestamp > windowMs) {
        requests.delete(key);
      }
    }

    // Check rate limit
    const userRequests = requests.get(ip) || { count: 0, timestamp: now };
    if (now - userRequests.timestamp > windowMs) {
      userRequests.count = 0;
      userRequests.timestamp = now;
    }

    if (userRequests.count >= max) {
      return res.status(429).json({ error: 'Too many requests' });
    }

    userRequests.count++;
    requests.set(ip, userRequests);
    next();
  };
}; 