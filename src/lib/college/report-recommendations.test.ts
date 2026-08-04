import { describe, expect, it } from "vitest";
import { buildReportRecommendations } from "./report-recommendations";

describe("buildReportRecommendations", () => {
  it("flags weak departments and drop-off in sample-report style", () => {
    const recs = buildReportRecommendations({
      enrolled: 100,
      invited: 120,
      completedPct: 61,
      institutionAvgPct: 61,
      passedCount: 12,
      byDepartment: [
        { name: "B.E Civil", pct: 40, warn: true },
        { name: "B.E Mechanical", pct: 42 },
        { name: "Nursing", pct: 80 },
      ],
      largestDropOff: {
        fromLabel: "Registered",
        toLabel: "Module 1",
        drop: 55,
      },
    });
    expect(recs[0]).toContain("lower-performing");
    expect(recs.some((r) => r.includes("drop-off"))).toBe(true);
    expect(recs.some((r) => r.includes("Nursing"))).toBe(true);
    expect(recs.some((r) => r.includes("12"))).toBe(true);
  });

  it("skips department nudge when lowest is already at or above 70%", () => {
    const recs = buildReportRecommendations({
      enrolled: 50,
      passedCount: 0,
      institutionAvgPct: 75,
      byDepartment: [{ name: "Nursing", pct: 72, warn: true }],
    });
    expect(recs.some((r) => r.includes("Increase participation"))).toBe(false);
    expect(recs[0]).toContain("Keep inviting");
  });

  it("uses empty-state copy when nobody is enrolled", () => {
    const recs = buildReportRecommendations({
      enrolled: 0,
      passedCount: 0,
      byDepartment: [],
    });
    expect(recs[0]).toContain("No enrolled students yet");
  });
});
