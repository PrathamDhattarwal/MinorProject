import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");
    return role ? { role, name } : null;
  });

  // Validate token / fetch fresh user info when token changes
  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }

    (async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          // token invalid/expired -> logout
          setToken(null);
          setUser(null);
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          localStorage.removeItem("name");
          return;
        }
        const data = await res.json();
        // backend /auth/me may return role/name — fallback to localStorage if missing
        const role = data.role || localStorage.getItem("role");
        const name = data.name || localStorage.getItem("name");
        setUser({ role, name });
        if (role) localStorage.setItem("role", role);
        if (name) localStorage.setItem("name", name);
      } catch (err) {
        console.error("Auth validation failed:", err);
      }
    })();
  }, [token]);

  // call this on successful login
  const login = (newToken, role = null, name = null) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    if (role) {
      localStorage.setItem("role", role);
      setUser((u) => ({ ...(u || {}), role }));
    }
    if (name) {
      localStorage.setItem("name", name);
      setUser((u) => ({ ...(u || {}), name }));
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    setToken(null);
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
