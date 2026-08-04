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
import { api } from "@/lib/api/client";
import type { PublicStudent } from "@/lib/api/types";

type AuthState = {
  student: PublicStudent | null;
  loading: boolean;
  /** Server-read: college session cookie was present on this request. */
  hasCollegeCookie: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
  setStudent: (student: PublicStudent | null) => void;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({
  children,
  hasStudentCookie = false,
  hasCollegeCookie = false,
}: {
  children: ReactNode;
  /** Server-read: student session cookie was present on this request. */
  hasStudentCookie?: boolean;
  /** Server-read: college session cookie was present on this request. */
  hasCollegeCookie?: boolean;
}) {
  const [student, setStudent] = useState<PublicStudent | null>(null);
  // Skip the loading gate when the server already knows there is no student cookie.
  const [sessionLoading, setSessionLoading] = useState(hasStudentCookie);
  const loading = hasStudentCookie ? sessionLoading : false;

  const refresh = useCallback(async () => {
    try {
      const data = await api.get<{ student: PublicStudent }>("/api/auth/session");
      setStudent(data.student);
    } catch {
      setStudent(null);
    } finally {
      setSessionLoading(false);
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
    if (!hasStudentCookie) return;
    let cancelled = false;
    void (async () => {
      try {
        const data = await api.get<{ student: PublicStudent }>(
          "/api/auth/session",
        );
        if (!cancelled) setStudent(data.student);
      } catch {
        if (!cancelled) setStudent(null);
      } finally {
        if (!cancelled) setSessionLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [hasStudentCookie]);

  const value = useMemo(
    () => ({
      student,
      loading,
      hasCollegeCookie,
      refresh,
      logout,
      setStudent,
    }),
    [student, loading, hasCollegeCookie, refresh, logout],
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
