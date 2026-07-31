import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend";
import {
  firstZodError,
  registerCollegeSchema,
} from "@/lib/security/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = registerCollegeSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { message: firstZodError(parsed.error) },
      { status: 400 },
    );
  }

  const result = await backendFetch<{ message: string; registered: boolean }>(
    "/college/register",
    {
      method: "POST",
      body: parsed.data,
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
