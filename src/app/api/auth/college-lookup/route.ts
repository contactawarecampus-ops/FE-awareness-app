import { NextResponse } from "next/server";
import type { CollegeLookupResponse } from "@/lib/api/types";

export const runtime = "nodejs";

/**
 * Domain-based college lookup is retired.
 * Students join colleges only via staff CSV invites.
 */
export async function GET() {
  return NextResponse.json({
    recognised: false,
    independentAllowed: true,
  } satisfies CollegeLookupResponse);
}
