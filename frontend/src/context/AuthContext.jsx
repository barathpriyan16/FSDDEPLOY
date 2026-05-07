import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("studycloud_token"));
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    async function hydrate() {
      if (!token) {
        setInitializing(false);
        return;
      }
      try {
        const { data } = await api.get("/auth/me");
        setUser(data.user);
      } catch {
        localStorage.removeItem("studycloud_token");
        setToken(null);
      } finally {
        setInitializing(false);
      }
    }
    hydrate();
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      initializing,
      async login(payload) {
        const { data } = await api.post("/auth/login", payload);
        localStorage.setItem("studycloud_token", data.token);
        setToken(data.token);
        setUser(data.user);
      },
      async register(payload) {
        const { data } = await api.post("/auth/register", payload);
        localStorage.setItem("studycloud_token", data.token);
        setToken(data.token);
        setUser(data.user);
      },
      logout() {
        localStorage.removeItem("studycloud_token");
        setToken(null);
        setUser(null);
      }
    }),
    [user, token, initializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
