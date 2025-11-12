import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  // token from localStorage (persist across refresh)
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  // user object { role, name } or null
  const [user, setUser] = useState(() => {
    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");
    return role ? { role, name } : null;
  });

  // loading indicates we're validating token (prevents flashes)
  const [loading, setLoading] = useState(false);

  // Validate token with backend /auth/me whenever token changes
  useEffect(() => {
  // skip if no token
  if (!token) {
    setUser(null);
    setLoading(false);
    return;
  }

  // skip if already validated this token
  if (user && !loading) return;

  setLoading(true);
  (async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Invalid token");
      const data = await res.json();
      const role = data.role || localStorage.getItem("role");
      const name = data.name || localStorage.getItem("name");
      setUser({ role, name });
    } catch (err) {
      console.error("Auth validation failed:", err);
      localStorage.clear();
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  })();
  // only run once per token
}, [token]);

  // call this after successful login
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
    <AuthContext.Provider value={{ token, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
