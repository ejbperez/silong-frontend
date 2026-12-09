"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { login as authenticateLogin } from "./service";
import type { AuthResult, LoginCredentials, User } from "./types";

interface AuthContextValue {
  user: User | null;
  login: (credentials: LoginCredentials) => Promise<AuthResult>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    login: async (credentials) => {
      const result = await authenticateLogin(credentials);
      if (result.success && result.user) {
        setUser(result.user);
      }
      return result;
    },
    logout: () => {
      setUser(null);
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
