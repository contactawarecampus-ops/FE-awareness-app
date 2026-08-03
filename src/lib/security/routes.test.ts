import { describe, expect, it } from "vitest";
import {
  isAdminPath,
  isAuthPage,
  isCollegeAuthPage,
  isCollegeConsolePath,
  isStaffPath,
  isStudentProtectedPath,
} from "@/lib/security/routes";
import {
  postAuthDestination,
  safeCollegeNextPath,
  safeNextPath,
  sanitizeLoginNextParam,
} from "@/lib/auth/routing";
import type { PublicStudent } from "@/lib/api/types";

describe("route guards", () => {
  it("marks student portal paths as protected", () => {
    expect(isStudentProtectedPath("/learn")).toBe(true);
    expect(isStudentProtectedPath("/learn/lessons/intro")).toBe(true);
    expect(isStudentProtectedPath("/dashboard")).toBe(true);
    expect(isStudentProtectedPath("/hub")).toBe(true);
    expect(isStudentProtectedPath("/profile")).toBe(true);
    expect(isStudentProtectedPath("/about")).toBe(false);
  });

  it("marks admin and college console as staff surfaces", () => {
    expect(isAdminPath("/admin")).toBe(true);
    expect(isCollegeConsolePath("/college")).toBe(true);
    expect(isCollegeConsolePath("/college/students")).toBe(true);
    expect(isCollegeConsolePath("/college/login")).toBe(false);
    expect(isCollegeAuthPage("/college/login")).toBe(true);
    expect(isStaffPath("/college/students")).toBe(true);
    expect(isStaffPath("/learn")).toBe(false);
  });

  it("detects auth pages", () => {
    expect(isAuthPage("/login")).toBe(true);
    expect(isAuthPage("/register")).toBe(true);
    expect(isAuthPage("/invite/accept")).toBe(true);
    expect(isAuthPage("/forgot-password")).toBe(false);
  });
});

describe("safeNextPath", () => {
  it("allows same-origin relative paths", () => {
    expect(safeNextPath("/learn")).toBe("/learn");
    expect(safeNextPath("/learn/lessons/a")).toBe("/learn/lessons/a");
  });

  it("blocks open redirects", () => {
    expect(safeNextPath("https://evil.com")).toBeNull();
    expect(safeNextPath("//evil.com")).toBeNull();
    expect(safeNextPath("/\\evil.com")).toBeNull();
    expect(safeNextPath("/%2f%2fevil.com")).toBeNull();
    expect(safeNextPath("/learn@evil.com")).toBeNull();
    expect(safeNextPath("/learn?x=1")).toBeNull();
    expect(safeNextPath("/learn#frag")).toBeNull();
    expect(safeNextPath("/learn\n/admin")).toBeNull();
  });

  it("blocks staff destinations for students", () => {
    expect(safeNextPath("/admin")).toBeNull();
    expect(safeNextPath("/admin/modules")).toBeNull();
    expect(safeNextPath("/college")).toBeNull();
  });
});

describe("safeCollegeNextPath", () => {
  it("allows college console paths only", () => {
    expect(safeCollegeNextPath("/college")).toBe("/college");
    expect(safeCollegeNextPath("/college/students")).toBe("/college/students");
    expect(safeCollegeNextPath("/college/login")).toBeNull();
    expect(safeCollegeNextPath("/learn")).toBeNull();
  });
});

describe("sanitizeLoginNextParam", () => {
  it("strips external and cross-portal next values on student login", () => {
    expect(sanitizeLoginNextParam("https://evil.example", "student")).toEqual({
      action: "strip",
    });
    expect(sanitizeLoginNextParam("//evil.example", "student")).toEqual({
      action: "strip",
    });
    expect(sanitizeLoginNextParam("/college", "student")).toEqual({
      action: "strip",
    });
    expect(sanitizeLoginNextParam("/admin", "student")).toEqual({
      action: "strip",
    });
  });

  it("keeps safe student next values", () => {
    expect(sanitizeLoginNextParam("/learn", "student")).toEqual({
      action: "keep",
      next: "/learn",
    });
    expect(sanitizeLoginNextParam(null, "student")).toEqual({
      action: "absent",
    });
  });

  it("strips student destinations on college login", () => {
    expect(sanitizeLoginNextParam("/learn", "college")).toEqual({
      action: "strip",
    });
    expect(sanitizeLoginNextParam("/dashboard", "college")).toEqual({
      action: "strip",
    });
    expect(sanitizeLoginNextParam("/college/students", "college")).toEqual({
      action: "keep",
      next: "/college/students",
    });
  });
});

describe("postAuthDestination", () => {
  const base: PublicStudent = {
    id: "1",
    email: "a@b.edu",
    firstName: "A",
    lastName: "B",
    initials: "AB",
    language: "en",
    department: null,
    year: null,
    privacyPolicyAccepted: true,
    privacyContractAccepted: false,
    onboardingCompleted: false,
    affiliation: "college",
    college: {
      id: "c1",
      name: "Demo",
      emailDomain: "b.edu",
      isIndependentPool: false,
    },
  };

  it("sends incomplete onboarding to privacy then language", () => {
    expect(postAuthDestination(base)).toBe("/onboarding/privacy");
    expect(
      postAuthDestination({ ...base, privacyContractAccepted: true }),
    ).toBe("/onboarding/language");
    expect(
      postAuthDestination({
        ...base,
        privacyContractAccepted: true,
        onboardingCompleted: true,
      }),
    ).toBe("/dashboard");
  });
});
