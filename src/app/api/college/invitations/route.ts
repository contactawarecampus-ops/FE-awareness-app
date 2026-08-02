import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import { getCollegeSessionToken } from "@/lib/server/college-session";
import {
  firstZodError,
  uploadInvitesSchema,
} from "@/lib/security/validation";
import type {
  CollegeInvitationsResponse,
  InviteUploadResponse,
} from "@/lib/api/types";

export const runtime = "nodejs";

function buildInvitationsQuery(incoming: URLSearchParams) {
  const params = new URLSearchParams();
  const page = Number(incoming.get("page") ?? "1");
  const pageSize = Number(incoming.get("pageSize") ?? "20");
  const status = incoming.get("status")?.trim() || "all";

  params.set("page", String(Number.isFinite(page) && page > 0 ? page : 1));
  if (pageSize === 10 || pageSize === 20 || pageSize === 50) {
    params.set("pageSize", String(pageSize));
  } else {
    params.set("pageSize", "20");
  }
  if (["all", "pending", "expired", "accepted"].includes(status)) {
    params.set("status", status);
  }
  return params.toString();
}

export async function GET(request: Request) {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const qs = buildInvitationsQuery(new URL(request.url).searchParams);
  const result = await backendFetch<CollegeInvitationsResponse>(
    `/college/invitations?${qs}`,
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

export async function POST(request: Request) {
  const token = await getCollegeSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = uploadInvitesSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { message: firstZodError(parsed.error) },
      { status: 400 },
    );
  }

  const result = await backendFetch<InviteUploadResponse>(
    "/college/invitations",
    {
      method: "POST",
      body: parsed.data,
      token,
    },
  );

  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  return NextResponse.json(result.data);
}
