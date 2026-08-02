import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";
import type { InviteUploadJobResponse } from "@/lib/api/types";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ jobId: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { jobId: raw } = await context.params;
  const jobId = raw?.trim().slice(0, 80);
  if (!jobId) {
    return NextResponse.json({ message: "Job id required" }, { status: 400 });
  }

  const result = await backendFetch<InviteUploadJobResponse>(
    `/college/invitations/jobs/${encodeURIComponent(jobId)}`,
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
