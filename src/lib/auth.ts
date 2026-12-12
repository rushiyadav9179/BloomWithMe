import { apiRequest, ApiError } from './api';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string | null;
  avatarUrl: string | null;
  createdAt: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
}

interface ProfileResponse {
  success: boolean;
  user: AuthUser;
}

interface LogoutResponse extends AuthResponse {
  revoked: boolean;
}

let refreshPromise: Promise<AuthResponse> | null = null;

export function sendOtp(email: string) {
  return apiRequest<AuthResponse>('/auth/otp/send', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
    }),
  });
}

export function verifyOtp(email: string, token: string) {
  return apiRequest<AuthResponse>('/auth/otp/verify', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      token: token.trim(),
    }),
  });
}

export function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = apiRequest<AuthResponse>(
      '/auth/refresh',
      {
        method: 'POST',
        body: '{}',
      },
    ).finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const response =
      await apiRequest<ProfileResponse>('/auth/me');

    return response.user;
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) {
      throw error;
    }
  }

  try {
    await refreshSession();

    const response =
      await apiRequest<ProfileResponse>('/auth/me');

    return response.user;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }

    throw error;
  }
}

export async function loginWithGoogle() {
  const response = await apiRequest<{
    success: boolean;
    url: string;
  }>('/auth/google', {
    method: 'POST',
    body: '{}',
  });

  window.location.assign(response.url);
}

export async function logout() {
  if (refreshPromise) {
    await refreshPromise.catch(() => undefined);
  }

  return apiRequest<LogoutResponse>('/auth/logout', {
    method: 'POST',
    body: '{}',
  });
}