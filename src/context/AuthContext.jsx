
import { createContext, useContext, useEffect, useState } from "react";
import {
  loginRequest,
  logoutRequest,
  getCurrentUser,
} from "../services/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the existing login session on page refresh.
  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      try {
        const result = await getCurrentUser();

        if (active) {
          setUser(result.user || null);
        }
      } catch {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    checkSession();

    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password) => {
    const result = await loginRequest({ email, password });
    setUser(result.user);
    return result.user;
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
