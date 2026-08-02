import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(_request: Request, context: RouteContext) {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const inviteId = id?.trim().slice(0, 80);
  if (!inviteId) {
    return NextResponse.json({ message: "Invitation not found" }, { status: 404 });
  }

  const result = await backendFetch<{ invitation: unknown }>(
    `/college/invitations/${encodeURIComponent(inviteId)}/resend`,
    { method: "POST", token },
  );
  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }
  return NextResponse.json(result.data);
}
