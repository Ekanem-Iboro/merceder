import { useState, useEffect, useCallback } from "react";
import { api } from "@/lib/api";

export function useAuth() {
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("mhob_admin_token");
    if (token) {
      api.auth.me()
        .then((u) => {
          setUser(u);
          setAuthenticated(true);
        })
        .catch(() => {
          localStorage.removeItem("mhob_admin_token");
          localStorage.removeItem("mhob_admin_user");
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.auth.login(email, password);
    localStorage.setItem("mhob_admin_token", res.token);
    localStorage.setItem("mhob_admin_user", JSON.stringify(res.user));
    setUser(res.user);
    setAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("mhob_admin_token");
    localStorage.removeItem("mhob_admin_user");
    setAuthenticated(false);
    setUser(null);
  }, []);

  return { authenticated, user, loading, login, logout };
}
