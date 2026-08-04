/** Build report recommendation bullets from live outcome snapshot fields. */

export type ReportRecommendationInput = {
  enrolled: number;
  invited?: number;
  completedCount?: number;
  completedPct?: number;
  passedCount: number;
  avgScore?: number | null;
  institutionAvgPct?: number;
  byDepartment: Array<{
    name: string;
    pct: number;
    warn?: boolean;
    enrolled?: number;
  }>;
  largestDropOff?: {
    fromLabel: string;
    toLabel: string;
    drop: number;
  } | null;
  assessmentPassRate?: number;
};

/**
 * Produce sample-report-style recommendations (title + supporting sentence).
 * Each string is "Title sentence. Supporting detail."
 */
export function buildReportRecommendations(
  input: ReportRecommendationInput,
): string[] {
  const recs: string[] = [];
  const institutionAvg = input.institutionAvgPct ?? input.completedPct ?? 0;

  const sorted = input.byDepartment.slice().sort((a, b) => a.pct - b.pct);
  const lowest = input.byDepartment.find((d) => d.warn) ?? sorted[0];
  const top = input.byDepartment.slice().sort((a, b) => b.pct - a.pct)[0];

  // Cluster of weak departments (sample: Engineering)
  const weak = sorted.filter((d) => d.pct < institutionAvg - 10 && d.pct < 70);
  if (weak.length >= 2) {
    const names = weak
      .slice(0, 3)
      .map((d) => d.name)
      .join(", ");
    const avg = Math.round(
      weak.reduce((s, d) => s + d.pct, 0) / Math.max(weak.length, 1),
    );
    recs.push(
      `Increase participation across lower-performing departments. ${names} average ${avg}% completion against an institution average of ${institutionAvg}%. A departmental briefing at the start of the next cycle is recommended.`,
    );
  } else if (lowest && lowest.pct < 70) {
    recs.push(
      `Increase participation in ${lowest.name}. Completion (${lowest.pct}%) trails the institution average of ${institutionAvg}%. A department-specific nudge ahead of the next cycle is recommended.`,
    );
  }

  if (input.largestDropOff && input.largestDropOff.drop > 0) {
    const { fromLabel, toLabel, drop } = input.largestDropOff;
    recs.push(
      `Address the ${fromLabel} to ${toLabel} drop-off. ${drop.toLocaleString("en-IN")} students left the funnel at this stage — the single largest loss, and the one most easily recovered by a timely reminder.`,
    );
  }

  if (top && top.pct >= 70 && input.byDepartment.length > 1) {
    recs.push(
      `Formally recognise top-performing departments. ${top.name} achieved ${top.pct}% completion. Departmental recognition at the Academic Council is a low-cost driver of the following cycle's participation.`,
    );
  }

  if (input.passedCount > 0) {
    recs.push(
      `Include certificate evidence in annual filings. ${input.passedCount.toLocaleString("en-IN")} certificates issued — share the verification link in your NAAC / IQAC compliance pack.`,
    );
  }

  if (recs.length === 0 && input.enrolled > 0) {
    recs.push(
      `Keep inviting remaining cohorts and monitor module drop-off. Current enrolment is ${input.enrolled.toLocaleString("en-IN")} — continue outreach so completion rates stay accreditation-ready.`,
    );
  }

  if (recs.length === 0) {
    recs.push(
      `No enrolled students yet — upload invitations to start tracking outcomes. Once learners join, this report will populate automatically from platform records.`,
    );
  }

  return recs.slice(0, 4);
}
