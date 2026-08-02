/** Build report recommendation bullets from live outcome snapshot fields. */
export function buildReportRecommendations(input: {
  enrolled: number;
  passedCount: number;
  byDepartment: Array<{ name: string; pct: number; warn?: boolean }>;
}): string[] {
  const recs: string[] = [];
  const lowest =
    input.byDepartment.find((d) => d.warn) ??
    input.byDepartment.slice().sort((a, b) => a.pct - b.pct)[0];
  if (lowest && lowest.pct < 70) {
    recs.push(
      `${lowest.name} completion (${lowest.pct}%) trails other departments — consider a department-specific nudge.`,
    );
  }
  if (input.passedCount > 0) {
    recs.push(
      `${input.passedCount.toLocaleString()} certificates issued — share the verification link in your annual compliance filing.`,
    );
  }
  if (recs.length === 0 && input.enrolled > 0) {
    recs.push(
      "Keep inviting remaining cohorts and monitor module drop-off on Analytics.",
    );
  }
  if (recs.length === 0) {
    recs.push(
      "No enrolled students yet — upload invitations to start tracking outcomes.",
    );
  }
  return recs;
}
