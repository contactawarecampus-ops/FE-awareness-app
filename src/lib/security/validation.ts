import { z } from "zod";
import { ASK_CATEGORIES } from "@/lib/security/constants";

const strongPassword = z
  .string()
  .min(8)
  .max(128)
  .regex(/[A-Z]/, "Need an uppercase letter")
  .regex(/[a-z]/, "Need a lowercase letter")
  .regex(/\d/, "Need a number");

export const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
});

export const registerSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  password: strongPassword,
  privacyAccepted: z.literal(true),
});

export const acceptInviteSchema = z.object({
  token: z.string().trim().min(32).max(128),
  password: strongPassword,
  privacyAccepted: z.literal(true),
});

export const uploadInvitesSchema = z.object({
  students: z
    .array(
      z.object({
        email: z.string().trim().email().max(254),
        department: z.string().trim().min(1).max(80),
        year: z.string().trim().min(1).max(40),
        fullName: z.string().trim().min(2).max(120),
      }),
    )
    .min(1)
    .max(1000),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email().max(254),
});

export const resetPasswordSchema = z.object({
  token: z.string().trim().min(32).max(128),
  password: strongPassword,
});

export const registerCollegeSchema = z.object({
  contactName: z.string().trim().min(2).max(120),
  collegeName: z.string().trim().min(2).max(160),
  workEmail: z.string().trim().email().max(254),
  contactPhone: z
    .string()
    .trim()
    .min(8)
    .max(24)
    .regex(/^[+\d][\d\s\-()]{6,22}\d$/, "Enter a valid contact number"),
  message: z.string().trim().min(10).max(2000),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  college: z.string().trim().max(160).optional(),
  message: z.string().trim().min(10).max(2000),
});

export const preferencesSchema = z.object({
  language: z.enum(["en", "kn"]).optional(),
  department: z.string().trim().max(80).nullable().optional(),
  year: z.string().trim().max(40).nullable().optional(),
  privacyContractAccepted: z.literal(true).optional(),
});

export const profileSchema = z.object({
  firstName: z.string().trim().min(1).max(60).optional(),
  lastName: z.string().trim().min(1).max(60).optional(),
  language: z.enum(["en", "kn"]).optional(),
  department: z.string().trim().max(80).nullable().optional(),
  year: z.string().trim().max(40).nullable().optional(),
});

export const askSchema = z.object({
  question: z.string().trim().min(12).max(2000),
  category: z.enum(ASK_CATEGORIES),
});

export const quizSubmitSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().trim().min(1).max(64),
        optionId: z.string().trim().min(1).max(8),
      }),
    )
    .min(1),
});

export const assessmentSubmitSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().trim().min(1).max(64),
        answer: z.boolean(),
      }),
    )
    .min(1),
});

export function firstZodError(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Invalid input";
}
