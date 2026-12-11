import { createClient } from '@supabase/supabase-js';
import type { Request, Response, CookieOptions } from 'express';
import { env } from './env.js';

const PKCE_COOKIE = 'bloom_pkce';

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api/auth',
};

export function clearOAuthCookie(res: Response) {
  res.clearCookie(PKCE_COOKIE, cookieOptions);
}

export function createOAuthClient(
  req: Request,
  res: Response,
) {
  let verifier = typeof req.cookies[PKCE_COOKIE] === 'string'
    ? req.cookies[PKCE_COOKIE]
    : null;

  return createClient(
    env.SUPABASE_URL,
    env.SUPABASE_PUBLISHABLE_KEY,
    {
      auth: {
        flowType: 'pkce',
        persistSession: true,
        autoRefreshToken: false,
        detectSessionInUrl: false,
        storage: {
          getItem(key: string) {
            return key.endsWith('-code-verifier')
              ? verifier
              : null;
          },
          setItem(key: string, value: string) {
            if (key.endsWith('-code-verifier')) {
              verifier = value;

              res.cookie(PKCE_COOKIE, value, {
                ...cookieOptions,
                maxAge: 10 * 60 * 1000,
              });
            }
          },
          removeItem(key: string) {
            if (key.endsWith('-code-verifier')) {
              verifier = null;
              clearOAuthCookie(res);
            }
          },
        },
      },
    },
  );
}