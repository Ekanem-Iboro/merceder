import { useState, useEffect, useCallback } from 'react';
import { isAuthenticated, login as authLogin, logout as authLogout, getAuthUser } from '@/data/store';

export function useAuth() {
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);

  useEffect(() => {
    const auth = isAuthenticated();
    setAuthenticated(auth);
    if (auth) {
      setUser(getAuthUser());
    }
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    const success = await authLogin(email, password);
    if (success) {
      setAuthenticated(true);
      setUser(getAuthUser());
    }
    return success;
  }, []);

  const logout = useCallback(() => {
    authLogout();
    setAuthenticated(false);
    setUser(null);
  }, []);

  return { authenticated, user, login, logout };
}
