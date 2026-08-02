import { NextResponse } from "next/server";
import type { CollegeDashboardResponse } from "@/lib/api/types";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const course = new URL(request.url).searchParams.get("course")?.trim();
  const params = new URLSearchParams();
  if (course) params.set("course", course.slice(0, 80));
  const qs = params.toString();
  const path = qs ? `/college/dashboard?${qs}` : "/college/dashboard";

  const result = await backendFetch<CollegeDashboardResponse>(path, { token });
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
