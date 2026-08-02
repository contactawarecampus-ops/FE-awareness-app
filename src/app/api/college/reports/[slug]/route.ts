import { NextResponse } from "next/server";
import type { CollegeProgrammeReportResponse } from "@/lib/api/types";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  const courseSlug = slug?.trim().slice(0, 80);
  if (!courseSlug) {
    return NextResponse.json({ message: "Programme not found" }, { status: 404 });
  }

  const result = await backendFetch<CollegeProgrammeReportResponse>(
    `/college/reports/${encodeURIComponent(courseSlug)}`,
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
      "Cache-Control": "private, max-age=0, stale-while-revalidate=30",
    },
  });
}
