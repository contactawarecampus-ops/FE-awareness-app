import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import {
  clearSessionCookie,
  getSessionToken,
} from "@/lib/server/session";
import { shouldClearSessionOnStatus } from "@/lib/security/access-policy";
import { isAllowedBffPath } from "@/lib/security/bff-path";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ path: string[] }> };

async function proxy(request: Request, context: RouteContext) {
  const { path: parts } = await context.params;
  if (!isAllowedBffPath(parts ?? [])) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const joined = parts.join("/");
  const needsAuth = joined.startsWith("student/");
  const token = needsAuth ? await getSessionToken() : null;
  if (needsAuth && !token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  let body: unknown = undefined;
  if (request.method !== "GET" && request.method !== "HEAD") {
    const contentType = request.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      try {
        body = await request.json();
      } catch {
        return NextResponse.json(
          { message: "Invalid JSON body" },
          { status: 400 },
        );
      }
    }
  }

  const result = await backendFetch(`/${joined}`, {
    method: request.method,
    body,
    token,
  });

  if (!result.ok) {
    if (needsAuth && shouldClearSessionOnStatus(result.status)) {
      await clearSessionCookie();
    }
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  return NextResponse.json(result.data ?? {}, { status: result.status });
}

export async function GET(request: Request, context: RouteContext) {
  return proxy(request, context);
}

export async function POST(request: Request, context: RouteContext) {
  return proxy(request, context);
}

export async function PATCH(request: Request, context: RouteContext) {
  return proxy(request, context);
}
