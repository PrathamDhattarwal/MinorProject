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

  // Sync token and user info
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
        if (!res.ok) throw new Error("Invalid token");
        const data = await res.json();
        const role = data.role || localStorage.getItem("role");
        const name = data.name || localStorage.getItem("name");
        setUser({ role, name });
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("name");
        setToken(null);
        setUser(null);
      }
    })();
  }, [token]);

  const login = (newToken, role = null, name = null) => {
    localStorage.setItem("token", newToken);
    if (role) localStorage.setItem("role", role);
    if (name) localStorage.setItem("name", name);
    setToken(newToken);
    setUser({ role, name });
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
