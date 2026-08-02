import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";
import { buildCollegeStudentsBackendQuery } from "@/lib/college/students-query";
import type { CollegeStudentsResponse } from "@/lib/api/types";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const incoming = new URL(request.url).searchParams;
  const qs = buildCollegeStudentsBackendQuery(incoming);
  const path = qs ? `/college/students?${qs}` : "/college/students";

  const result = await backendFetch<CollegeStudentsResponse>(path, { token });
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
