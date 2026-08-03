import { describe, expect, it } from "vitest";
import { resolveDashboardCertificate } from "./dashboard-certificate";

describe("resolveDashboardCertificate", () => {
  it("returns not earned for missing/invalid payloads", () => {
    expect(resolveDashboardCertificate(undefined)).toEqual({
      earned: false,
      code: null,
    });
    expect(resolveDashboardCertificate(null)).toEqual({
      earned: false,
      code: null,
    });
    expect(resolveDashboardCertificate({ earned: true })).toEqual({
      earned: false,
      code: null,
    });
    expect(
      resolveDashboardCertificate({ earned: true, code: "HACKED" }),
    ).toEqual({ earned: false, code: null });
    expect(
      resolveDashboardCertificate({ earned: false, code: "AC-2026-00090001" }),
    ).toEqual({ earned: false, code: null });
  });

  it("accepts valid earned certificates only", () => {
    expect(
      resolveDashboardCertificate({
        earned: true,
        code: "ac-2026-00090001",
      }),
    ).toEqual({ earned: true, code: "AC-2026-00090001" });
  });

  it("rejects script-like or truncated codes", () => {
    expect(
      resolveDashboardCertificate({
        earned: true,
        code: "AC-2026-00090001<script>",
      }),
    ).toEqual({ earned: false, code: null });
  });
});
