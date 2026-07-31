import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import {
  firstZodError,
  forgotPasswordSchema,
} from "@/lib/security/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = forgotPasswordSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { message: firstZodError(parsed.error) },
      { status: 400 },
    );
  }

  const result = await backendFetch<{ message: string }>(
    "/auth/forgot-password",
    { method: "POST", body: parsed.data },
  );

  // Always return a generic success shape to avoid account enumeration via status
  if (!result.ok && result.status >= 500) {
    return NextResponse.json(
      { message: "Unable to process request right now. Try again shortly." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    message:
      result.ok && result.data.message
        ? result.data.message
        : "If an account exists for that email, we've sent a reset link. It expires in one hour.",
  });
}
