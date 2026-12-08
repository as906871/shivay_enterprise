import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, getToken, setToken } from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(Boolean(getToken()));

  useEffect(() => {
    if (!getToken()) return;
    api('/auth/me', { auth: true })
      .then(setAdmin)
      .catch(() => setToken(null))
      .finally(() => setChecking(false));
  }, []);

  const login = useCallback(async (email, password) => {
    const res = await api('/auth/login', { method: 'POST', body: { email, password } });
    setToken(res.token);
    setAdmin({ email: res.email });
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setAdmin(null);
  }, []);

  /** Authenticated request that logs out automatically when the session expires. */
  const authApi = useCallback(
    async (path, opts = {}) => {
      try {
        return await api(path, { ...opts, auth: true });
      } catch (err) {
        if (err.status === 401) logout();
        throw err;
      }
    },
    [logout]
  );

  return <AuthContext.Provider value={{ admin, checking, login, logout, authApi }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
