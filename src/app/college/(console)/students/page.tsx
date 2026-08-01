"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { StudentsTable } from "@/components/college/students-table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api, ApiError } from "@/lib/api/client";
import type {
  CollegeStudentStatus,
  CollegeStudentsResponse,
} from "@/lib/api/types";

/** Must match BE `HIV_COURSE_SLUG` — avoids an empty first request. */
const DEFAULT_COURSE_SLUG = "hiv-sexual-health";

const PAGE_SIZES = [10, 20, 50] as const;

const STATUS_OPTIONS: Array<{ value: CollegeStudentStatus; label: string }> = [
  { value: "not_started", label: "Not started" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "certified", label: "Certified" },
];

function deptLabel(department: string | null, year: string | null) {
  if (department && year) return `${department} · ${year}`;
  if (department) return department;
  if (year) return `Year ${year}`;
  return "—";
}

function isAbortError(err: unknown): boolean {
  return (
    (err instanceof DOMException && err.name === "AbortError") ||
    (err instanceof Error && err.name === "AbortError")
  );
}

export default function CollegeStudentsPage() {
  const [data, setData] = useState<CollegeStudentsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [status, setStatus] = useState("all");
  const [year, setYear] = useState("all");
  const [course, setCourse] = useState(DEFAULT_COURSE_SLUG);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<10 | 20 | 50>(20);

  useEffect(() => {
    const handle = window.setTimeout(() => {
      const next = searchInput.trim();
      setSearch((prev) => {
        if (prev !== next) {
          setPage(1);
        }
        return next;
      });
    }, 300);
    return () => window.clearTimeout(handle);
  }, [searchInput]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("pageSize", String(pageSize));
    params.set("course", course);
    if (search) params.set("search", search);
    if (department !== "all") params.set("department", department);
    if (status !== "all") params.set("status", status);
    if (year !== "all") params.set("year", year);
    return params.toString();
  }, [page, pageSize, search, department, status, year, course]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    void (async () => {
      try {
        const result = await api.get<CollegeStudentsResponse>(
          `/api/college/students?${queryString}`,
          controller.signal,
        );
        if (controller.signal.aborted) return;
        setData(result);
      } catch (err) {
        if (controller.signal.aborted || isAbortError(err)) return;
        const message =
          err instanceof ApiError ? err.message : "Could not load students";
        setError(message);
        setData(null);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    })();

    return () => controller.abort();
  }, [queryString]);

  const rows =
    data?.students.map((s) => ({
      id: s.id,
      name: `${s.firstName} ${s.lastName}`.trim(),
      email: s.email,
      dept: deptLabel(s.department, s.year),
      modules: `${s.modulesDone} / ${s.modulesTotal}`,
      status: s.status,
      cert: s.certificateCode ?? "—",
    })) ?? [];

  const total = data?.pagination.total ?? 0;
  const totalPages = data?.pagination.totalPages ?? 0;
  const currentPage = data?.pagination.page ?? page;
  const activePageSize = data?.pagination.pageSize ?? pageSize;
  const from = total === 0 ? 0 : (currentPage - 1) * activePageSize + 1;
  const to =
    total === 0 ? 0 : Math.min(currentPage * activePageSize, total);

  function applyFilter(setter: (value: string) => void) {
    return (value: string | null) => {
      if (value == null) return;
      setter(value);
      setPage(1);
    };
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Students
        </h1>
        <p className="mt-1 text-[14px] text-body">
          {data
            ? `${total.toLocaleString()} enrolled${
                data.applied.courseTitle
                  ? ` · ${data.applied.courseTitle}`
                  : ""
              }`
            : "Filter by programme, department, or status"}
        </p>
      </header>

      <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-4 lg:flex-row lg:flex-wrap lg:items-center">
        <div className="relative min-w-0 flex-1 lg:min-w-[220px]">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
          <Input
            placeholder="Search by name or email…"
            className="h-9 pl-9"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search students by name or email"
          />
        </div>

        <Select
          value={course}
          onValueChange={applyFilter(setCourse)}
        >
          <SelectTrigger className="h-9 w-full sm:w-[220px]">
            <SelectValue placeholder="Programme" />
          </SelectTrigger>
          <SelectContent>
            {(data?.filters.courses?.length
              ? data.filters.courses
              : [
                  {
                    id: "default",
                    slug: DEFAULT_COURSE_SLUG,
                    title: "HIV & Sexual Health Awareness",
                  },
                ]
            ).map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={department}
          onValueChange={applyFilter(setDepartment)}
        >
          <SelectTrigger className="h-9 w-full sm:w-[180px]">
            <SelectValue placeholder="Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All departments</SelectItem>
            {(data?.filters.departments ?? []).map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={status} onValueChange={applyFilter(setStatus)}>
          <SelectTrigger className="h-9 w-full sm:w-[160px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={year} onValueChange={applyFilter(setYear)}>
          <SelectTrigger className="h-9 w-full sm:w-[120px]">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All years</SelectItem>
            {(data?.filters.years ?? []).map((y) => (
              <SelectItem key={y} value={y}>
                Year {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2 text-[13px] text-subtle sm:flex-row sm:items-center sm:justify-between">
        <span>
          {loading
            ? "Loading…"
            : `Showing ${from}–${to} of ${total.toLocaleString()} students`}
        </span>
        <span className="hidden sm:inline">
          Aggregate view only · Hover over a student's name to view their email.
        </span>
      </div>

      {error ? (
        <div className="rounded-[14px] border border-apricot/40 bg-apricot-soft p-4 text-[14px] text-apricot-fg">
          {error}
        </div>
      ) : (
        <StudentsTable students={rows} />
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-[13px] text-subtle">
          <span>Rows per page</span>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => {
              if (value == null) return;
              const next = Number(value);
              if (next !== 10 && next !== 20 && next !== 50) return;
              setPageSize(next);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-9 w-[88px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZES.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading || currentPage <= 1}
            onClick={() => setPage(Math.max(1, currentPage - 1))}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-border px-3 text-[13px] font-medium text-ink disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
            Prev
          </button>
          <span className="min-w-[72px] text-center text-[13px] text-subtle">
            {totalPages === 0 ? "0 / 0" : `${currentPage} / ${totalPages}`}
          </span>
          <button
            type="button"
            disabled={loading || totalPages === 0 || currentPage >= totalPages}
            onClick={() => setPage(currentPage + 1)}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-border px-3 text-[13px] font-medium text-ink disabled:opacity-40"
          >
            Next
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
