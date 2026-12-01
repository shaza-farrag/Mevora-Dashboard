import { createContext, useEffect, useState } from "react";
import {
  login as loginApi,
  logout as logoutApi,
  getCurrentUser,
} from "../api/authApi";

export const AuthContext = createContext(null);

function getPayload(response) {
  return response?.data ?? response;
}

function getUser(payload) {
  return payload?.user ?? payload?.data?.user ?? null;
}

function getToken(payload) {
  return (
    payload?.token ??
    payload?.accessToken ??
    payload?.access_token ??
    payload?.data?.token ??
    payload?.data?.accessToken ??
    payload?.data?.access_token
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function checkAuth() {
      const token = localStorage.getItem("token");

      if (!token) {
        if (!cancelled) setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();
        const payload = getPayload(response);
        const currentUser = getUser(payload);

        if (!cancelled) {
          setUser(currentUser);
        }
      } catch {
        if (!cancelled) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    checkAuth();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (credentials) => {
    const response = await loginApi(credentials);
    const payload = getPayload(response);

    const token = getToken(payload);
    const loggedInUser = getUser(payload);

    if (!token) {
      throw new Error("Login response did not contain an access token.");
    }

    if (!loggedInUser) {
      throw new Error("Login response did not contain user information.");
    }

    if (String(loggedInUser.role ?? "").toLowerCase() !== "admin") {
      throw new Error("This account does not have Admin access.");
    }

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(loggedInUser));

    setUser(loggedInUser);

    return loggedInUser;
  };

  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      setUser(null);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: String(user?.role ?? "").toLowerCase() === "admin",
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}