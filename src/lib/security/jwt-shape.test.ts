import { describe, expect, it } from "vitest";
import { looksLikeJwt } from "@/lib/security/jwt-shape";

describe("looksLikeJwt", () => {
  it("accepts three base64url segments", () => {
    expect(looksLikeJwt("aaa.bbb.ccc")).toBe(true);
    expect(
      looksLikeJwt(
        "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk",
      ),
    ).toBe(true);
  });

  it("rejects missing, empty, or malformed tokens", () => {
    expect(looksLikeJwt(null)).toBe(false);
    expect(looksLikeJwt("")).toBe(false);
    expect(looksLikeJwt("forged.token")).toBe(false);
    expect(looksLikeJwt("forged.not.a.real.jwt")).toBe(false);
    expect(looksLikeJwt("a.b.")).toBe(false);
    expect(looksLikeJwt("a.b.c!")).toBe(false);
  });
});
