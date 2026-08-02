import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";
import type { InviteUploadJobResponse } from "@/lib/api/types";

export const runtime = "nodejs";

export async function GET() {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const result = await backendFetch<InviteUploadJobResponse>(
    "/college/invitations/jobs/active",
    { token },
  );

  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  return NextResponse.json(result.data, {
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}
