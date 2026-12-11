import type { Response, CookieOptions } from 'express';
import type { Session } from '@supabase/supabase-js';
import { env } from '../config/env.js';

export const ACCESS_COOKIE = 'bloom_access';
export const REFRESH_COOKIE = 'bloom_refresh';

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api/auth',
};

export function setAuthCookies(
  res: Response,
  session: Session,
) {
  res.cookie(ACCESS_COOKIE, session.access_token, {
    ...cookieOptions,
    maxAge: session.expires_in * 1000,
  });

  res.cookie(REFRESH_COOKIE, session.refresh_token, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export function clearAuthCookies(res: Response) {
  res.clearCookie(ACCESS_COOKIE, cookieOptions);
  res.clearCookie(REFRESH_COOKIE, cookieOptions);
}