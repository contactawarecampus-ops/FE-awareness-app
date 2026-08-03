import { describe, expect, it } from "vitest";
import {
  classifyHttpAccess,
  defaultMessageForStatus,
  shouldClearSessionOnStatus,
} from "@/lib/security/access-policy";

describe("access-policy", () => {
  it("classifies auth vs authorization vs missing", () => {
    expect(classifyHttpAccess(401)).toBe("unauthorized");
    expect(classifyHttpAccess(403)).toBe("forbidden");
    expect(classifyHttpAccess(404)).toBe("not_found");
    expect(classifyHttpAccess(500)).toBe("other");
  });

  it("clears session only on 401 — never on locked/forbidden content", () => {
    expect(shouldClearSessionOnStatus(401)).toBe(true);
    expect(shouldClearSessionOnStatus(403)).toBe(false);
    expect(shouldClearSessionOnStatus(404)).toBe(false);
    expect(shouldClearSessionOnStatus(500)).toBe(false);
  });

  it("uses distinct copy for forbidden vs sign-in", () => {
    expect(defaultMessageForStatus(401)).toMatch(/sign in/i);
    expect(defaultMessageForStatus(403)).toMatch(/locked/i);
    expect(defaultMessageForStatus(403)).not.toMatch(/sign in/i);
  });
});
