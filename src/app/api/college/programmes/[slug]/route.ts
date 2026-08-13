import { NextResponse } from "next/server";
import type { CollegeProgrammeSetting } from "@/lib/api/types";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const result = await backendFetch<CollegeProgrammeSetting>(
    `/college/programmes/${encodeURIComponent(slug)}`,
    {
      token,
      method: "PATCH",
      body,
    },
  );
  if (!result.ok) {
    const details =
      result.details &&
      typeof result.details === "object" &&
      !Array.isArray(result.details)
        ? (result.details as Record<string, unknown>)
        : null;
    return NextResponse.json(
      {
        message: result.message,
        ...(typeof details?.code === "string" ? { code: details.code } : {}),
        ...(typeof details?.enrolledStudentCount === "number"
          ? { enrolledStudentCount: details.enrolledStudentCount }
          : {}),
      },
      { status: result.status },
    );
  }
  return NextResponse.json(result.data);
}
