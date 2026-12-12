import type {
  Request,
  Response,
  NextFunction,
} from 'express';
import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';

export const otpSendLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many OTP requests. Please try again later.',
  },
});

export const otpVerifyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many verification attempts.',
  },
});

export const oauthLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again later.',
  },
});

export const refreshLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many session refresh attempts.',
  },
});

export function requireTrustedOrigin(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const origin = req.get('origin');

  if (origin !== new URL(env.CLIENT_URL).origin) {
    res.status(403).json({
      success: false,
      message: 'Untrusted request origin.',
    });
    return;
  }

  if (!req.is('application/json')) {
    res.status(415).json({
      success: false,
      message: 'JSON content type required.',
    });
    return;
  }

  next();
}