import { NextResponse } from "next/server";
import type { CollegeProgrammesSettingsResponse } from "@/lib/api/types";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";

export const runtime = "nodejs";

export async function GET() {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const result = await backendFetch<CollegeProgrammesSettingsResponse>(
    "/college/programmes",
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
      "Cache-Control": "private, max-age=0, stale-while-revalidate=20",
    },
  });
}
