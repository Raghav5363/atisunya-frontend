"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type AuthUser = {
  email: string;
  name: string;
  role: string;
};

type AuthContextValue = {
  clearUser: () => void;
  setUser: (user: AuthUser) => void;
  user: AuthUser | null;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "atisunya-auth-user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<AuthUser | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {}
  }, [user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      clearUser: () => setUserState(null),
      setUser: (nextUser) => setUserState(nextUser),
      user,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
