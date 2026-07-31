import { NextResponse } from "next/server";
import type { CollegeLookupResponse } from "@/lib/api/types";
import { backendFetch } from "@/lib/server/backend";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = (searchParams.get("email") ?? "").trim().slice(0, 254);

  if (!email || !email.includes("@")) {
    return NextResponse.json({ recognised: false } satisfies CollegeLookupResponse);
  }

  const result = await backendFetch<CollegeLookupResponse>(
    "/auth/college-lookup",
    { searchParams: { email } },
  );

  if (!result.ok) {
    return NextResponse.json({ recognised: false } satisfies CollegeLookupResponse);
  }

  return NextResponse.json(result.data);
}
