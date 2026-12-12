import { createContext } from 'react';
import type { AuthUser } from '../lib/auth';

export interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  reloadUser: () => Promise<void>;
  requestOtp: (email: string) => Promise<void>;
  confirmOtp: (email: string, token: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext =
  createContext<AuthContextValue | undefined>(undefined);