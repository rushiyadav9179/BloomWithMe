import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';

import { env } from './config/env.js';
import healthRoutes from './routes/health.routes.js';
import authRoutes from './routes/auth.routes.js';
import {
  notFound,
  errorHandler,
} from './middleware/error.middleware.js';

const app = express();

app.disable('x-powered-by');

app.set('trust proxy', env.TRUST_PROXY_HOPS || false);

// Security headers
app.use(helmet());

// Allow requests from the configured frontend
app.use(cors({
  origin: new URL(env.CLIENT_URL).origin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token'],
}));

// Protect the API against excessive requests
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 150,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
}));

// Request parsing
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({
  extended: false,
  limit: '100kb',
}));
app.use(cookieParser());

// API routes
app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Welcome to BloomWithMe API',
  });
});

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;