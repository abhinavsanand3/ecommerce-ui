import React, { createContext, useContext, useMemo, useState, useCallback, useEffect } from "react";

const AuthContext = createContext(null);

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
const TOKEN_STORAGE_KEY = "auth_token";

export function AuthProvider({ children }) {
  // Initialize token from localStorage
  const [token, setTokenState] = useState(() => {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY) || null;
    } catch (error) {
      console.error("Error reading token from localStorage:", error);
      return null;
    }
  });
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(false);

  const fetchUserProfile = useCallback(async (authToken) => {
    if (!authToken) {
      setUser(null);
      return;
    }

    setLoadingUser(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/users/me`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
      } else {
        console.error("Failed to fetch user profile");
        setUser(null);
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);
      setUser(null);
    } finally {
      setLoadingUser(false);
    }
  }, []);

  const updateToken = useCallback(async (newToken) => {
    try {
      if (newToken) {
        // Save token to localStorage
        localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
      } else {
        // Remove token from localStorage
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      }
    } catch (error) {
      console.error("Error saving token to localStorage:", error);
    }

    setTokenState(newToken);
    if (newToken) {
      await fetchUserProfile(newToken);
    } else {
      setUser(null);
    }
  }, [fetchUserProfile]);

  const updateUser = useCallback((userData) => {
    setUser(userData);
  }, []);

  const refreshUser = useCallback(() => {
    if (token) {
      return fetchUserProfile(token);
    }
  }, [token, fetchUserProfile]);

  // Load user profile when token is restored from localStorage on mount
  useEffect(() => {
    if (token) {
      fetchUserProfile(token);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount when token is loaded from localStorage

  const value = useMemo(
    () => ({ 
      token, 
      setToken: updateToken, 
      user, 
      setUser: updateUser,
      loadingUser,
      refreshUser
    }),
    [token, user, loadingUser, updateToken, updateUser, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
