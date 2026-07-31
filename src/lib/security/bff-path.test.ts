import { describe, expect, it } from "vitest";
import { isAllowedBffPath, isSafePathSegment } from "@/lib/security/bff-path";
import { CERT_CODE_PATTERN, SLUG_PATTERN } from "@/lib/security/constants";

describe("slug and cert patterns", () => {
  it("accepts valid lesson slugs", () => {
    expect(SLUG_PATTERN.test("hiv-basics")).toBe(true);
    expect(SLUG_PATTERN.test("Module_1")).toBe(false);
    expect(SLUG_PATTERN.test("../etc")).toBe(false);
  });

  it("accepts AwareCampus certificate codes only", () => {
    expect(CERT_CODE_PATTERN.test("AC-2026-000001")).toBe(true);
    expect(CERT_CODE_PATTERN.test("AC-2026-00000001")).toBe(true);
    expect(CERT_CODE_PATTERN.test("AC-26-1")).toBe(false);
    expect(CERT_CODE_PATTERN.test("ac-2026-000001")).toBe(true);
  });
});

describe("BFF path allowlist", () => {
  it("allows student and public certificate prefixes", () => {
    expect(isAllowedBffPath(["student", "dashboard"])).toBe(true);
    expect(isAllowedBffPath(["student", "courses", "hiv-basics"])).toBe(true);
    expect(
      isAllowedBffPath(["public", "certificates", "AC-2026-000001"]),
    ).toBe(true);
  });

  it("blocks path traversal and admin/college proxies", () => {
    expect(isSafePathSegment("..")).toBe(false);
    expect(isSafePathSegment("foo/../bar")).toBe(false);
    expect(isAllowedBffPath(["admin", "institutions"])).toBe(false);
    expect(isAllowedBffPath(["college", "students"])).toBe(false);
    expect(isAllowedBffPath(["student", "..", "secrets"])).toBe(false);
  });

  it("rejects empty or oversized paths", () => {
    expect(isAllowedBffPath([])).toBe(false);
    expect(isAllowedBffPath(["student", "", "dashboard"])).toBe(false);
    expect(
      isAllowedBffPath([
        "student",
        "a",
        "b",
        "c",
        "d",
        "e",
        "f",
        "g",
        "h",
      ]),
    ).toBe(false);
  });
});
