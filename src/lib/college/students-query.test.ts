import { describe, expect, it } from "vitest";
import { buildCollegeStudentsBackendQuery } from "./students-query";

describe("buildCollegeStudentsBackendQuery", () => {
  it("forwards only allowlisted pagination and filters", () => {
    const qs = buildCollegeStudentsBackendQuery(
      new URLSearchParams({
        page: "2",
        pageSize: "50",
        search: " ananya ",
        department: "B.Sc Nursing",
        year: "2",
        status: "certified",
        course: "hiv-sexual-health",
        hack: "1",
      }),
    );

    const params = new URLSearchParams(qs);
    expect(params.get("page")).toBe("2");
    expect(params.get("pageSize")).toBe("50");
    expect(params.get("search")).toBe("ananya");
    expect(params.get("department")).toBe("B.Sc Nursing");
    expect(params.get("year")).toBe("2");
    expect(params.get("status")).toBe("certified");
    expect(params.get("course")).toBe("hiv-sexual-health");
    expect(params.get("hack")).toBeNull();
  });

  it("drops invalid page, pageSize, and status values", () => {
    const qs = buildCollegeStudentsBackendQuery(
      new URLSearchParams({
        page: "0",
        pageSize: "15",
        status: "invited",
        search: "   ",
      }),
    );

    expect(qs).toBe("");
  });

  it("truncates oversized search input", () => {
    const qs = buildCollegeStudentsBackendQuery(
      new URLSearchParams({
        search: "x".repeat(200),
      }),
    );
    expect(new URLSearchParams(qs).get("search")).toHaveLength(120);
  });
});
