import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';

import { AuthContext } from './auth-context';
import {
  AuthNotification,
  type AuthNotice,
} from '../components/auth/AuthNotification';

import {
  getCurrentUser,
  sendOtp,
  verifyOtp,
  loginWithGoogle,
  logout,
  type AuthUser,
} from '../lib/auth';

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [notice, setNotice] = useState<AuthNotice | null>(null);

  const callbackStatus = useRef(
    new URLSearchParams(window.location.search).get('auth'),
  );

  const dismissNotice = useCallback(() => {
    setNotice(null);
  }, []);

  const operationId = useRef(0);
  const pendingLoad = useRef<Promise<AuthUser | null> | null>(null);

  const reloadUser = useCallback(async () => {
    const id = ++operationId.current;

    setIsLoading(true);
    setError(null);

    try {
      if (!pendingLoad.current) {
        pendingLoad.current = getCurrentUser().finally(() => {
          pendingLoad.current = null;
        });
      }

      const currentUser = await pendingLoad.current;

      if (id === operationId.current) {
        setUser(currentUser);
      }
    } catch (err) {
      if (id === operationId.current) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to restore your session.',
        );
      }
    } finally {
      if (id === operationId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);

    if (url.searchParams.has('auth')) {
      url.searchParams.delete('auth');

      window.history.replaceState(
        window.history.state,
        '',
        url.toString(),
      );
    }

    const id = ++operationId.current;

    if (!pendingLoad.current) {
      pendingLoad.current = getCurrentUser().finally(() => {
        pendingLoad.current = null;
      });
    }

    void pendingLoad.current.then((currentUser) => {
      if (id === operationId.current) {
        setUser(currentUser);

        if (callbackStatus.current === 'success' && currentUser) {
          setNotice({
            type: 'success',
            title: 'Welcome to Bloom With Me!',
            message: 'You have successfully logged in.',
          });
        } else if (
          callbackStatus.current === 'failed' ||
          callbackStatus.current === 'success'
        ) {
          setNotice({
            type: 'error',
            title: 'Login unsuccessful',
            message: 'Please try signing in again.',
          });
        }

        callbackStatus.current = null;
      }
    }).catch((err: unknown) => {
      if (id === operationId.current) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to restore your session.',
        );
      }
    }).finally(() => {
      if (id === operationId.current) {
        setIsLoading(false);
      }
    });

    return () => {
      operationId.current += 1;
    };
  }, []);

  const requestOtp = useCallback(async (email: string) => {
    await sendOtp(email);
  }, []);

  const confirmOtp = useCallback(
    async (email: string, token: string) => {
      if (pendingLoad.current) {
        await pendingLoad.current.catch(() => undefined);
      }

      const id = ++operationId.current;

      setIsLoading(true);
      setError(null);

      try {
        await verifyOtp(email, token);

        const currentUser = await getCurrentUser();

        if (!currentUser) {
          throw new Error('Unable to restore your session.');
        }

        if (id === operationId.current) {
          setUser(currentUser);

          setNotice({
            type: 'success',
            title: 'Welcome to Bloom With Me!',
            message: 'Your email has been verified successfully.',
          });
        }
      } finally {
        if (id === operationId.current) {
          setIsLoading(false);
        }
      }
    },
    [],
  );

  const signOut = useCallback(async () => {
    const id = ++operationId.current;

    setIsLoading(true);
    setError(null);

    try {
      if (pendingLoad.current) {
        await pendingLoad.current.catch(() => undefined);
      }

      const result = await logout();

      if (id === operationId.current) {
        setUser(null);

        if (!result.revoked) {
          setError(result.message);

          setNotice({
            type: 'error',
            title: 'Local session cleared',
            message: 'Remote session revocation could not be confirmed.',
          });
        } else {
          setNotice({
            type: 'logout',
            title: 'See you soon, lovely!',
            message: 'You have successfully logged out.',
          });
        }
      }
    } catch (err) {
      if (id === operationId.current) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to log out.',
        );
      }

      throw err;
    } finally {
      if (id === operationId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: user !== null,
      error,
      reloadUser,
      requestOtp,
      confirmOtp,
      signInWithGoogle: loginWithGoogle,
      signOut,
    }),
    [
      user,
      isLoading,
      error,
      reloadUser,
      requestOtp,
      confirmOtp,
      signOut,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}

      {notice && (
        <AuthNotification
          notice={notice}
          onClose={dismissNotice}
        />
      )}
    </AuthContext.Provider>
  );
}