"use client";

import { useQuery } from "@tanstack/react-query";
import { api, ApiError } from "@/lib/api/client";
import type {
  CollegeAnalyticsResponse,
  CollegeDashboardResponse,
  CollegeProgrammeReportResponse,
  CollegeReportsIndexResponse,
  CollegeStudentsResponse,
} from "@/lib/api/types";

export const collegeKeys = {
  dashboard: (course?: string) =>
    ["college", "dashboard", course ?? "default"] as const,
  analytics: (course: string) => ["college", "analytics", course] as const,
  students: (queryString: string) =>
    ["college", "students", queryString] as const,
  reportsIndex: () => ["college", "reports"] as const,
  report: (slug: string) => ["college", "reports", slug] as const,
};

function errorMessage(err: unknown, fallback: string) {
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error) return err.message;
  return fallback;
}

export function useCollegeDashboard(course?: string) {
  const qs = course ? `?course=${encodeURIComponent(course)}` : "";
  return useQuery({
    queryKey: collegeKeys.dashboard(course),
    queryFn: ({ signal }) =>
      api.get<CollegeDashboardResponse>(`/api/college/dashboard${qs}`, signal),
    staleTime: 45_000,
  });
}

export function useCollegeAnalytics(course: string) {
  return useQuery({
    queryKey: collegeKeys.analytics(course),
    queryFn: ({ signal }) => {
      const qs = new URLSearchParams({ course });
      return api.get<CollegeAnalyticsResponse>(
        `/api/college/analytics?${qs}`,
        signal,
      );
    },
    staleTime: 45_000,
  });
}

export function useCollegeStudents(queryString: string) {
  return useQuery({
    queryKey: collegeKeys.students(queryString),
    queryFn: ({ signal }) =>
      api.get<CollegeStudentsResponse>(
        `/api/college/students?${queryString}`,
        signal,
      ),
    staleTime: 25_000,
    placeholderData: (previous) => previous,
  });
}

export function useCollegeReportsIndex() {
  return useQuery({
    queryKey: collegeKeys.reportsIndex(),
    queryFn: ({ signal }) =>
      api.get<CollegeReportsIndexResponse>("/api/college/reports", signal),
    staleTime: 45_000,
  });
}

export function useCollegeReport(slug: string) {
  return useQuery({
    queryKey: collegeKeys.report(slug),
    queryFn: ({ signal }) =>
      api.get<CollegeProgrammeReportResponse>(
        `/api/college/reports/${encodeURIComponent(slug)}`,
        signal,
      ),
    staleTime: 45_000,
    enabled: Boolean(slug),
  });
}

export { errorMessage };
