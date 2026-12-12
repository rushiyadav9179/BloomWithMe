import type { Request, Response } from 'express';
import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env.js';
import { createAuthClient } from '../config/auth-client.js';
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  setAuthCookies,
  clearAuthCookies,
} from '../utils/auth-cookies.js';

export async function getCurrentUser(
  req: Request,
  res: Response,
) {
  const token = req.cookies[ACCESS_COOKIE];

  if (typeof token !== 'string' || !token) {
    res.status(401).json({
      success: false,
      message: 'Authentication required.',
    });
    return;
  }

  const supabase = createAuthClient();
  const { data, error } = await supabase.auth.getUser(token);

  if (error && (
    error.status === 429 ||
    (error.status ?? 0) >= 500 ||
    !error.status
  )) {
    res.status(503).json({
      success: false,
      message: 'Session verification temporarily unavailable.',
    });
    return;
  }

  if (error || !data.user) {
    res.status(401).json({
      success: false,
      message: 'Invalid or expired session.',
    });
    return;
  }

  const profileClient = createClient(
    env.SUPABASE_URL,
    env.SUPABASE_PUBLISHABLE_KEY,
    {
      global: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    },
  );

  const { data: profile, error: profileError } =
    await profileClient
      .from('profiles')
      .select('id, full_name, avatar_url, created_at')
      .eq('id', data.user.id)
      .maybeSingle();

  if (profileError || !profile) {
    res.status(500).json({
      success: false,
      message: 'Unable to retrieve customer profile.',
    });
    return;
  }

  res.json({
    success: true,
    user: {
      id: data.user.id,
      email: data.user.email,
      fullName: profile.full_name
        ?? data.user.user_metadata?.full_name
        ?? null,
      avatarUrl: profile.avatar_url
        ?? data.user.user_metadata?.avatar_url
        ?? null,
      createdAt: profile.created_at,
    },
  });
}

export async function refreshSession(
  req: Request,
  res: Response,
) {
  const token = req.cookies[REFRESH_COOKIE];

  if (typeof token !== 'string' || !token) {
    clearAuthCookies(res);
    res.status(401).json({
      success: false,
      message: 'Session expired. Please log in again.',
    });
    return;
  }

  const supabase = createAuthClient();

  const { data, error } =
    await supabase.auth.refreshSession({
      refresh_token: token,
    });

  if (error || !data.session) {
    if (error?.status === 429 || (error?.status ?? 0) >= 500 || !error?.status) {
      res.status(503).json({
        success: false,
        message: 'Session refresh temporarily unavailable.',
      });
      return;
    }

    clearAuthCookies(res);
    res.status(401).json({
      success: false,
      message: 'Session expired. Please log in again.',
    });
    return;
  }

  setAuthCookies(res, data.session);

  res.json({
    success: true,
    message: 'Session refreshed successfully.',
  });
}

export async function logout(
  req: Request,
  res: Response,
) {
  const accessToken = req.cookies[ACCESS_COOKIE];
  const refreshToken = req.cookies[REFRESH_COOKIE];

  let revoked = false;

  try {
    if (
      typeof accessToken === 'string' &&
      typeof refreshToken === 'string'
    ) {
      const supabase = createAuthClient();

      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });

      if (!error) {
        const result = await supabase.auth.signOut({
          scope: 'local',
        });

        revoked = !result.error;
      }
    } else if (typeof refreshToken === 'string') {
      const supabase = createAuthClient();

      const { data, error } =
        await supabase.auth.refreshSession({
          refresh_token: refreshToken,
        });

      if (!error && data.session) {
        const result = await supabase.auth.signOut({
          scope: 'local',
        });

        revoked = !result.error;
      }
    } else if (!accessToken && !refreshToken) {
      revoked = true;
    }
  } catch {
    console.warn('Session revocation could not be confirmed.');
  } finally {
    clearAuthCookies(res);
  }

  res.json({
    success: true,
    revoked,
    message: revoked
      ? 'Logged out successfully.'
      : 'Local session cleared. Remote revocation not confirmed.',
  });
}