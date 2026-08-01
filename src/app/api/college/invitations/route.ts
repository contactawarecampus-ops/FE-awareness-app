import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";
import {
  firstZodError,
  uploadInvitesSchema,
} from "@/lib/security/validation";
import type { InviteUploadResponse } from "@/lib/api/types";

export const runtime = "nodejs";

export async function GET() {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const result = await backendFetch<{ invitations: unknown[] }>(
    "/college/invitations",
    { token },
  );
  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }
  return NextResponse.json(result.data);
}

export async function POST(request: Request) {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = uploadInvitesSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { message: firstZodError(parsed.error) },
      { status: 400 },
    );
  }

  const result = await backendFetch<InviteUploadResponse>(
    "/college/invitations",
    {
      method: "POST",
      body: parsed.data,
      token,
    },
  );

  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  return NextResponse.json(result.data);
}
