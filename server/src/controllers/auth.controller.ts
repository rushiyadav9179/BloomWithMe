import type { Request, Response } from 'express';
import { z } from 'zod';
import { createAuthClient } from '../config/auth-client.js';
import { setAuthCookies } from '../utils/auth-cookies.js';

const emailSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).email(),
});

const verifySchema = emailSchema.extend({
  token: z.string().regex(/^\d{6}$/),
});

export async function sendOtp(
  req: Request,
  res: Response,
) {
  const parsed = emailSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Enter a valid email address.',
    });
    return;
  }

  const supabase = createAuthClient();

  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      shouldCreateUser: true,
    },
  });

  if (error) {
    console.warn('OTP request failed:', error.code);
  }

  // Generic response prevents account enumeration.
  res.status(200).json({
    success: true,
    message: 'If the request is accepted, a verification code will be sent.',
  });
}

export async function verifyOtp(
  req: Request,
  res: Response,
) {
  const parsed = verifySchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Enter a valid email and six-digit OTP.',
    });
    return;
  }

  const supabase = createAuthClient();

  const { data, error } = await supabase.auth.verifyOtp({
    email: parsed.data.email,
    token: parsed.data.token,
    type: 'email',
  });

  if (error || !data.session || !data.user) {
    res.status(401).json({
      success: false,
      message: 'Invalid or expired verification code.',
    });
    return;
  }

  setAuthCookies(res, data.session);

  res.status(200).json({
    success: true,
    message: 'Email verified successfully.',
    user: {
      id: data.user.id,
      email: data.user.email,
    },
  });
}