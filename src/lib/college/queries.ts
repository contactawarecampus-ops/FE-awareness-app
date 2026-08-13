"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, ApiError } from "@/lib/api/client";
import type {
  CollegeAnalyticsResponse,
  CollegeDashboardResponse,
  CollegeInvitationsResponse,
  CollegeProgrammeReportResponse,
  CollegeProgrammeSetting,
  CollegeProgrammesSettingsResponse,
  CollegeReportsIndexResponse,
  CollegeStudentsResponse,
  InviteUploadJob,
  InviteUploadJobResponse,
} from "@/lib/api/types";

export const collegeKeys = {
  dashboard: (course?: string) =>
    ["college", "dashboard", course ?? "default"] as const,
  analytics: (course: string) => ["college", "analytics", course] as const,
  students: (queryString: string) =>
    ["college", "students", queryString] as const,
  reportsIndex: () => ["college", "reports"] as const,
  report: (slug: string) => ["college", "reports", slug] as const,
  programmes: () => ["college", "programmes"] as const,
  invitations: (queryString: string) =>
    ["college", "invitations", queryString] as const,
  inviteJob: (jobId: string) => ["college", "invite-job", jobId] as const,
  inviteJobActive: () => ["college", "invite-job", "active"] as const,
};

function errorMessage(err: unknown, fallback: string) {
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error) return err.message;
  return fallback;
}

async function invalidateCollegeConsole(queryClient: ReturnType<typeof useQueryClient>) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: ["college", "dashboard"] }),
    queryClient.invalidateQueries({ queryKey: ["college", "students"] }),
    queryClient.invalidateQueries({ queryKey: ["college", "analytics"] }),
    queryClient.invalidateQueries({ queryKey: ["college", "reports"] }),
    queryClient.invalidateQueries({ queryKey: ["college", "programmes"] }),
    queryClient.invalidateQueries({ queryKey: ["college", "invitations"] }),
  ]);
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

export function useCollegeProgrammes() {
  return useQuery({
    queryKey: collegeKeys.programmes(),
    queryFn: ({ signal }) =>
      api.get<CollegeProgrammesSettingsResponse>(
        "/api/college/programmes",
        signal,
      ),
    staleTime: 20_000,
  });
}

export function useUpdateCollegeProgramme() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      slug,
      visible,
      locked,
      confirmBlockEnrolled,
    }: {
      slug: string;
      visible?: boolean;
      locked?: boolean;
      confirmBlockEnrolled?: boolean;
    }) =>
      api.patch<CollegeProgrammeSetting>(
        `/api/college/programmes/${encodeURIComponent(slug)}`,
        { visible, locked, confirmBlockEnrolled },
      ),
    onSuccess: async (updated) => {
      queryClient.setQueryData<CollegeProgrammesSettingsResponse>(
        collegeKeys.programmes(),
        (prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            programmes: prev.programmes.map((p) =>
              p.slug === updated.slug ? { ...p, ...updated } : p,
            ),
          };
        },
      );
    },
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

export function useCollegeInvitations(queryString: string) {
  return useQuery({
    queryKey: collegeKeys.invitations(queryString),
    queryFn: ({ signal }) =>
      api.get<CollegeInvitationsResponse>(
        `/api/college/invitations?${queryString}`,
        signal,
      ),
    staleTime: 20_000,
    placeholderData: (previous) => previous,
  });
}

function isJobActive(job: InviteUploadJob | null | undefined) {
  return job?.status === "queued" || job?.status === "running";
}

export function useActiveInviteUploadJob() {
  return useQuery({
    queryKey: collegeKeys.inviteJobActive(),
    queryFn: ({ signal }) =>
      api.get<InviteUploadJobResponse>(
        "/api/college/invitations/jobs/active",
        signal,
      ),
    staleTime: 0,
    refetchInterval: (query) =>
      isJobActive(query.state.data?.job) ? 1500 : false,
  });
}

export function useInviteUploadJob(jobId: string | null) {
  return useQuery({
    queryKey: collegeKeys.inviteJob(jobId ?? "none"),
    queryFn: ({ signal }) =>
      api.get<InviteUploadJobResponse>(
        `/api/college/invitations/jobs/${encodeURIComponent(jobId!)}`,
        signal,
      ),
    enabled: Boolean(jobId),
    staleTime: 0,
    refetchInterval: (query) =>
      isJobActive(query.state.data?.job) ? 1500 : false,
  });
}

export function useStartInviteUploadJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (students: Array<{
      email: string;
      department: string;
      year: string;
    }>) =>
      api.post<InviteUploadJobResponse>("/api/college/invitations/jobs", {
        students,
      }),
    onSuccess: async (data) => {
      if (data.job) {
        queryClient.setQueryData(collegeKeys.inviteJobActive(), data);
        queryClient.setQueryData(collegeKeys.inviteJob(data.job.id), data);
      }
    },
  });
}

export function useUploadCollegeInvites() {
  return useStartInviteUploadJob();
}

export function useResendCollegeInvite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      api.post<{ invitation: CollegeInvitationsResponse["invitations"][number] }>(
        `/api/college/invitations/${encodeURIComponent(id)}/resend`,
      ),
    onSuccess: async () => {
      await invalidateCollegeConsole(queryClient);
    },
  });
}

export { errorMessage, isJobActive };
