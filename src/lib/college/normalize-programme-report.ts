import type { CollegeProgrammeReportResponse } from "@/lib/api/types";

type LooseReport = Partial<CollegeProgrammeReportResponse> & {
  college: CollegeProgrammeReportResponse["college"];
  course: CollegeProgrammeReportResponse["course"];
  summary: CollegeProgrammeReportResponse["summary"];
  funnel?: CollegeProgrammeReportResponse["funnel"];
  byDepartment?: CollegeProgrammeReportResponse["byDepartment"];
};

/** Fill reportMetrics / meta / invited from whatever the API currently returns. */
export function normalizeProgrammeReport(raw: LooseReport): {
  college: CollegeProgrammeReportResponse["college"];
  course: CollegeProgrammeReportResponse["course"] & {
    estimatedMinutes: number | null;
  };
  invited: number;
  summary: CollegeProgrammeReportResponse["summary"];
  funnel: NonNullable<CollegeProgrammeReportResponse["funnel"]>;
  byDepartment: NonNullable<CollegeProgrammeReportResponse["byDepartment"]>;
  reportMetrics: NonNullable<CollegeProgrammeReportResponse["reportMetrics"]>;
  meta: NonNullable<CollegeProgrammeReportResponse["meta"]>;
} {
  const summary = raw.summary;
  const funnel = raw.funnel ?? [];
  const byDepartment = (raw.byDepartment ?? []).map((d) => ({
    ...d,
    certified: d.certified ?? d.completed,
    certifiedPct: d.certifiedPct ?? d.pct,
    avgScore: d.avgScore ?? null,
  }));

  const invited = raw.invited ?? summary.enrolled;
  const certificatesIssued =
    raw.reportMetrics?.certificatesIssued ?? summary.passedCount;

  const estimatedHoursFromCourse =
    raw.course.estimatedMinutes != null && raw.course.estimatedMinutes > 0
      ? Math.round((raw.course.estimatedMinutes / 60) * 10) / 10
      : null;

  const largestDropOff =
    raw.reportMetrics?.largestDropOff ?? deriveLargestDropOff(funnel);

  const generatedAt = raw.meta?.generatedAt ?? new Date().toISOString();

  return {
    college: raw.college,
    course: {
      ...raw.course,
      estimatedMinutes: raw.course.estimatedMinutes ?? null,
    },
    invited,
    summary,
    funnel,
    byDepartment,
    reportMetrics: {
      certificatesIssued,
      departmentsParticipated:
        raw.reportMetrics?.departmentsParticipated ?? byDepartment.length,
      avgLearningHours:
        raw.reportMetrics?.avgLearningHours ?? estimatedHoursFromCourse,
      avgScore: raw.reportMetrics?.avgScore ?? null,
      assessmentAttempted: raw.reportMetrics?.assessmentAttempted ?? 0,
      assessmentPassed: raw.reportMetrics?.assessmentPassed ?? 0,
      assessmentPassRate: raw.reportMetrics?.assessmentPassRate ?? 0,
      largestDropOff,
    },
    meta: {
      reportId:
        raw.meta?.reportId ??
        buildClientReportId(raw.college.id, raw.course.slug, generatedAt),
      generatedAt,
      academicYear: raw.meta?.academicYear ?? academicYearLabel(generatedAt),
      programme:
        raw.meta?.programme?.trim() || "Student Health & Wellbeing",
      collegeName: raw.meta?.collegeName ?? raw.college.name,
    },
  };
}

function deriveLargestDropOff(
  funnel: Array<{ label: string; value: number; warn?: boolean }>,
): NonNullable<
  CollegeProgrammeReportResponse["reportMetrics"]
>["largestDropOff"] {
  const warned = funnel.findIndex((s) => s.warn);
  if (warned > 0) {
    return {
      fromLabel: funnel[warned - 1].label,
      toLabel: funnel[warned].label,
      drop: Math.max(0, funnel[warned - 1].value - funnel[warned].value),
    };
  }

  let worstDrop = 0;
  let worstIndex = -1;
  for (let i = 1; i < funnel.length; i++) {
    const drop = funnel[i - 1].value - funnel[i].value;
    if (drop > worstDrop) {
      worstDrop = drop;
      worstIndex = i;
    }
  }
  if (worstIndex < 0 || worstDrop <= 0) return null;
  return {
    fromLabel: funnel[worstIndex - 1].label,
    toLabel: funnel[worstIndex].label,
    drop: worstDrop,
  };
}

function academicYearLabel(iso: string): string {
  const date = new Date(iso);
  const year = date.getFullYear();
  const month = date.getMonth();
  const start = month >= 5 ? year : year - 1;
  const end = (start + 1) % 100;
  return `${start}–${String(end).padStart(2, "0")}`;
}

function buildClientReportId(
  collegeId: string,
  courseSlug: string,
  iso: string,
): string {
  const year = new Date(iso).getFullYear();
  const seed = `${collegeId}:${courseSlug}:${year}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return `AC-${year}-${String(hash % 10000).padStart(4, "0")}`;
}
