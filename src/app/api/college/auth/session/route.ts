import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import {
  clearCollegeSessionCookie,
  getCollegeSessionToken,
  setCollegeSessionCookie,
} from "@/lib/server/college-session";
import { firstZodError, loginSchema } from "@/lib/security/validation";
import type { PublicCollegeStaff } from "@/lib/api/types";

export const runtime = "nodejs";

type LoginBackend = {
  accessToken: string;
  tokenType: string;
  staff: PublicCollegeStaff;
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

  const result = await backendFetch<LoginBackend>("/college/auth/login", {
    method: "POST",
    body: parsed.data,
  });

  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  await setCollegeSessionCookie(result.data.accessToken);

  return NextResponse.json({
    staff: result.data.staff,
  });
}

export async function DELETE() {
  await clearCollegeSessionCookie();
  return NextResponse.json({ ok: true });
}

export async function GET() {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const result = await backendFetch<PublicCollegeStaff>("/college/auth/me", {
    token,
  });
  if (!result.ok) {
    if (result.status === 401) {
      await clearCollegeSessionCookie();
    }
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  return NextResponse.json({ staff: result.data });
}
