"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api, ApiError } from "@/lib/api/client";
import type { PublicStudent } from "@/lib/api/types";

type AuthState = {
  student: PublicStudent | null;
  loading: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
  setStudent: (student: PublicStudent | null) => void;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<PublicStudent | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await api.get<{ student: PublicStudent }>("/api/auth/session");
      setStudent(data.student);
    } catch (error) {
      if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
        setStudent(null);
      } else {
        setStudent(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiRequestLogout();
    } finally {
      setStudent(null);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({ student, loading, refresh, logout, setStudent }),
    [student, loading, refresh, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

async function apiRequestLogout() {
  await fetch("/api/auth/session", {
    method: "DELETE",
    credentials: "same-origin",
  });
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}

/** Safe for shells that may render before provider mounts in tests */
export function useAuthOptional(): AuthState | null {
  return useContext(AuthContext);
}
