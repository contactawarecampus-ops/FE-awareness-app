import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import {
  clearSessionCookie,
  getSessionToken,
  setSessionCookie,
} from "@/lib/server/session";
import { firstZodError, loginSchema } from "@/lib/security/validation";
import type { PublicStudent } from "@/lib/api/types";

export const runtime = "nodejs";

type LoginBackend = {
  accessToken: string;
  tokenType: string;
  student: PublicStudent;
};

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { message: firstZodError(parsed.error) },
      { status: 400 },
    );
  }

  const result = await backendFetch<LoginBackend>("/auth/login", {
    method: "POST",
    body: parsed.data,
  });

  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  await setSessionCookie(result.data.accessToken);

  return NextResponse.json({
    student: result.data.student,
  });
}

export async function DELETE() {
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}

export async function GET() {
  const token = await getSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const result = await backendFetch<PublicStudent>("/auth/me", { token });
  if (!result.ok) {
    if (result.status === 401) {
      await clearSessionCookie();
    }
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  return NextResponse.json({ student: result.data });
}
