import type { Request, Response } from 'express';
import { env } from '../config/env.js';
import {
  createOAuthClient,
  clearOAuthCookie,
} from '../config/oauth-client.js';
import { setAuthCookies } from '../utils/auth-cookies.js';

const frontendUrl = new URL(
  env.CLIENT_PATH,
  env.CLIENT_URL,
);

const callbackUrl = new URL(
  '/api/auth/callback',
  env.CLIENT_URL,
).toString();

function redirectWithStatus(
  res: Response,
  status: string,
) {
  const url = new URL(frontendUrl);
  url.searchParams.set('auth', status);
  res.redirect(303, url.toString());
}

export async function googleLogin(
  req: Request,
  res: Response,
) {
  clearOAuthCookie(res);

  const supabase = createOAuthClient(req, res);

  const { data, error } =
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: callbackUrl,
        skipBrowserRedirect: true,
        queryParams: {
          prompt: 'select_account',
        },
      },
    });

  if (error || !data.url) {
    clearOAuthCookie(res);
    res.status(503).json({
      success: false,
      message: 'Google login temporarily unavailable.',
    });
    return;
  }

  res.json({
    success: true,
    url: data.url,
  });
}

export async function googleCallback(
  req: Request,
  res: Response,
) {
  const code = req.query.code;

  if (
    req.query.error ||
    typeof code !== 'string' ||
    !code
  ) {
    clearOAuthCookie(res);
    redirectWithStatus(res, 'failed');
    return;
  }

  const supabase = createOAuthClient(req, res);

  const { data, error } =
    await supabase.auth.exchangeCodeForSession(code);

  clearOAuthCookie(res);

  if (error || !data.session || !data.user) {
    redirectWithStatus(res, 'failed');
    return;
  }

  setAuthCookies(res, data.session);

  redirectWithStatus(res, 'success');
}