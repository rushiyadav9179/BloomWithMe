import {
  getCurrentUser,
  refreshSession,
  logout,
} from '../controllers/session.controller.js';

import {
  googleLogin,
  googleCallback,
} from '../controllers/oauth.controller.js';

import { Router } from 'express';
import {
  sendOtp,
  verifyOtp,
} from '../controllers/auth.controller.js';
import {
  oauthLimiter,
  refreshLimiter,
  otpSendLimiter,
  otpVerifyLimiter,
  requireTrustedOrigin,
} from '../middleware/auth-security.middleware.js';

const router = Router();

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

router.post(
  '/otp/send',
  requireTrustedOrigin,
  otpSendLimiter,
  sendOtp,
);

router.post(
  '/otp/verify',
  requireTrustedOrigin,
  otpVerifyLimiter,
  verifyOtp,
);

router.post(
  '/google',
  requireTrustedOrigin,
  oauthLimiter,
  googleLogin,
);
router.get('/callback', googleCallback);

router.get('/me', getCurrentUser);

router.post(
  '/refresh',
  requireTrustedOrigin,
  refreshLimiter,
  refreshSession,
);

router.post(
  '/logout',
  requireTrustedOrigin,
  logout,
);

export default router;