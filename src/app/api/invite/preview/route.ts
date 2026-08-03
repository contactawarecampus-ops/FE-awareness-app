import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";

export const runtime = "nodejs";

/**
 * Public invite preview — email + optional CSV fullName for accept form prefill.
 */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token")?.trim() ?? "";
  if (token.length < 32 || token.length > 200) {
    return NextResponse.json(
      { message: "Invalid or expired invitation" },
      { status: 401 },
    );
  }

  const result = await backendFetch<{
    email: string;
    fullName: string | null;
    department: string | null;
    year: string | null;
    collegeName: string;
  }>("/college/invitations/preview", {
    method: "GET",
    searchParams: { token },
  });

  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  return NextResponse.json(result.data);
}
