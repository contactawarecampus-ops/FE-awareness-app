"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { api } from "@/lib/api/client";
import type { PublicCollegeStaff } from "@/lib/api/types";
import { postAuthDestination } from "@/lib/auth/routing";

export type PublicSessionCta =
  | { loading: true; kind: null; href: null; label: null }
  | { loading: false; kind: "guest"; href: null; label: null }
  | {
      loading: false;
      kind: "student" | "college";
      href: string;
      label: string;
    };

/**
 * Resolves public-site CTAs from whichever portal session is active.
 * Student session wins if both cookies somehow exist.
 *
 * When the server reports no session cookies, guest CTAs render immediately
 * (no client round-trips / skeletons).
 */
export function usePublicSessionCta(): PublicSessionCta {
  const {
    student,
    loading: studentLoading,
    hasCollegeCookie,
  } = useAuth();
  const [collegeStaff, setCollegeStaff] = useState<PublicCollegeStaff | null>(
    null,
  );
  const [collegeFetchLoading, setCollegeFetchLoading] = useState(
    hasCollegeCookie && !student,
  );

  useEffect(() => {
    if (studentLoading || student || !hasCollegeCookie) return;

    let cancelled = false;

    void (async () => {
      try {
        const data = await api.get<{ staff: PublicCollegeStaff }>(
          "/api/college/auth/session",
        );
        if (!cancelled) setCollegeStaff(data.staff);
      } catch {
        if (!cancelled) setCollegeStaff(null);
      } finally {
        if (!cancelled) setCollegeFetchLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [student, studentLoading, hasCollegeCookie]);

  const collegeLoading =
    !student && hasCollegeCookie ? collegeFetchLoading : false;
  const resolvedCollegeStaff =
    student || !hasCollegeCookie ? null : collegeStaff;

  if (studentLoading || (!student && collegeLoading)) {
    return { loading: true, kind: null, href: null, label: null };
  }

  if (student) {
    return {
      loading: false,
      kind: "student",
      href: postAuthDestination(student),
      label: "Continue Learning",
    };
  }

  if (resolvedCollegeStaff) {
    return {
      loading: false,
      kind: "college",
      href: "/college",
      label: "Open Portal",
    };
  }

  return { loading: false, kind: "guest", href: null, label: null };
}
