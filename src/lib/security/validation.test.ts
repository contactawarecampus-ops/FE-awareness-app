import { describe, expect, it } from "vitest";
import {
  acceptInviteSchema,
  askSchema,
  contactMessageSchema,
  loginSchema,
  profileSchema,
  registerCollegeSchema,
  registerSchema,
  uploadInvitesSchema,
} from "@/lib/security/validation";

describe("loginSchema", () => {
  it("accepts valid credentials", () => {
    const result = loginSchema.safeParse({
      email: "student@democollege.edu",
      password: "Student@123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "x",
    });
    expect(result.success).toBe(false);
  });
});

describe("registerSchema", () => {
  it("requires strong password and privacy acceptance", () => {
    expect(
      registerSchema.safeParse({
        fullName: "Ada Lovelace",
        email: "ada@college.edu",
        password: "weak",
        privacyAccepted: true,
      }).success,
    ).toBe(false);

    expect(
      registerSchema.safeParse({
        fullName: "Ada Lovelace",
        email: "ada@college.edu",
        password: "Strong@Pass1",
        privacyAccepted: false,
      }).success,
    ).toBe(false);

    expect(
      registerSchema.safeParse({
        fullName: "Ada Lovelace",
        email: "ada@college.edu",
        password: "Strong@Pass1",
        privacyAccepted: true,
      }).success,
    ).toBe(true);
  });
});

describe("acceptInviteSchema", () => {
  it("does not accept a client-supplied fullName", () => {
    const result = acceptInviteSchema.safeParse({
      token: "a".repeat(64),
      password: "Strong@Pass1",
      privacyAccepted: true,
      fullName: "Attacker Name",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).not.toHaveProperty("fullName");
    }
  });

  it("requires strong password and privacy", () => {
    expect(
      acceptInviteSchema.safeParse({
        token: "a".repeat(64),
        password: "weak",
        privacyAccepted: true,
      }).success,
    ).toBe(false);
  });
});

describe("uploadInvitesSchema", () => {
  it("requires fullName on each row", () => {
    expect(
      uploadInvitesSchema.safeParse({
        students: [{ email: "a@x.com", department: "CS", year: "1" }],
      }).success,
    ).toBe(false);

    expect(
      uploadInvitesSchema.safeParse({
        students: [
          {
            email: "a@x.com",
            department: "CS",
            year: "1",
            fullName: "Ada Lovelace",
          },
        ],
      }).success,
    ).toBe(true);
  });
});

describe("askSchema XSS / injection input", () => {
  it("rejects overly short questions", () => {
    expect(
      askSchema.safeParse({
        question: "<script>",
        category: "Something else",
      }).success,
    ).toBe(false);
  });

  it("accepts long text that includes angle brackets as plain text", () => {
    const result = askSchema.safeParse({
      question:
        "Is it safe if someone writes <script>alert(1)</script> in a message about testing?",
      category: "HIV & testing",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      // Stored/validated as text — React escapes on render; not executed as HTML
      expect(result.data.question).toContain("<script>");
    }
  });

  it("rejects unknown categories", () => {
    expect(
      askSchema.safeParse({
        question: "This is a long enough question about campus support options.",
        category: "Hacked category",
      }).success,
    ).toBe(false);
  });
});

describe("profileSchema", () => {
  it("does not accept email mutation fields", () => {
    const result = profileSchema.safeParse({
      firstName: "Sam",
      email: "attacker@evil.com",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).not.toHaveProperty("email");
    }
  });
});

describe("contactMessageSchema", () => {
  it("accepts a support message without college", () => {
    const result = contactMessageSchema.safeParse({
      name: "Priya Sharma",
      email: "priya@college.edu",
      message: "Can we start a pilot this term?",
    });
    expect(result.success).toBe(true);
  });

  it("rejects a short message", () => {
    expect(
      contactMessageSchema.safeParse({
        name: "Priya Sharma",
        email: "priya@college.edu",
        message: "Hi",
      }).success,
    ).toBe(false);
  });
});

describe("registerCollegeSchema", () => {
  it("accepts a complete college registration", () => {
    const result = registerCollegeSchema.safeParse({
      contactName: "Dr Priya Sharma",
      collegeName: "Demo College of Karnataka",
      workEmail: "dean@college.edu",
      contactPhone: "+91 98765 43210",
      message: "We would like to pilot with nursing students this term.",
    });
    expect(result.success).toBe(true);
  });
});
