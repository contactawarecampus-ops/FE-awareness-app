import { NextResponse } from "next/server";
import type { PublicStudent } from "@/lib/api/types";
import { backendFetch } from "@/lib/server/backend";
import { setSessionCookie } from "@/lib/server/session";
import {
  acceptInviteSchema,
  firstZodError,
} from "@/lib/security/validation";

export const runtime = "nodejs";

type AcceptBackend = {
  accessToken: string;
  student: PublicStudent;
};

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = acceptInviteSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { message: firstZodError(parsed.error) },
      { status: 400 },
    );
  }

  const result = await backendFetch<AcceptBackend>(
    "/college/invitations/accept",
    {
      method: "POST",
      body: parsed.data,
    },
  );

  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  await setSessionCookie(result.data.accessToken);

  return NextResponse.json({ student: result.data.student }, { status: 201 });
}
