import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth';
import { rateLimit } from './middleware/rateLimiter';
import config from './config';

// Initialize app
const app = express();

// Security middleware
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use(cors({
  origin: config.frontendUrl,
  credentials: true
}));

// Apply rate limiting
app.use(rateLimit());

// Routes
app.use('/api/auth', authRoutes);

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(config.port, () => {
  console.log(`Auth server running on port ${config.port}`);
}); 