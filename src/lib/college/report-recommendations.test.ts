import { describe, expect, it } from "vitest";
import { buildReportRecommendations } from "./report-recommendations";
import { collegeKeys } from "./queries";

describe("collegeKeys", () => {
  it("scopes dashboard, reports index, and report detail keys", () => {
    expect(collegeKeys.dashboard()).toEqual([
      "college",
      "dashboard",
      "default",
    ]);
    expect(collegeKeys.reportsIndex()).toEqual(["college", "reports"]);
    expect(collegeKeys.report("hiv-sexual-health")).toEqual([
      "college",
      "reports",
      "hiv-sexual-health",
    ]);
  });
});

describe("buildReportRecommendations", () => {
  it("flags the lowest department and certificate count", () => {
    const recs = buildReportRecommendations({
      enrolled: 100,
      passedCount: 12,
      byDepartment: [
        { name: "B.E", pct: 40, warn: true },
        { name: "Nursing", pct: 80 },
      ],
    });
    expect(recs[0]).toContain("B.E");
    expect(recs[0]).toContain("40%");
    expect(recs[1]).toContain("12");
  });

  it("skips department nudge when lowest is already at or above 70%", () => {
    const recs = buildReportRecommendations({
      enrolled: 50,
      passedCount: 0,
      byDepartment: [{ name: "Nursing", pct: 72, warn: true }],
    });
    expect(recs.some((r) => r.includes("trails"))).toBe(false);
    expect(recs[0]).toContain("Keep inviting");
  });

  it("uses empty-state copy when nobody is enrolled", () => {
    const recs = buildReportRecommendations({
      enrolled: 0,
      passedCount: 0,
      byDepartment: [],
    });
    expect(recs).toEqual([
      "No enrolled students yet — upload invitations to start tracking outcomes.",
    ]);
  });
});
