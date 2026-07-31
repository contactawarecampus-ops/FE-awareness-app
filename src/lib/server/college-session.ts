import { cookies } from "next/headers";
import {
  COLLEGE_SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
} from "@/lib/security/constants";

function cookieSecure(): boolean {
  return process.env.NODE_ENV === "production";
}

export async function setCollegeSessionCookie(token: string): Promise<void> {
  const jar = await cookies();
  jar.set(COLLEGE_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: cookieSecure(),
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearCollegeSessionCookie(): Promise<void> {
  const jar = await cookies();
  jar.set(COLLEGE_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: cookieSecure(),
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getCollegeSessionToken(): Promise<string | null> {
  const jar = await cookies();
  const value = jar.get(COLLEGE_SESSION_COOKIE)?.value?.trim();
  return value && value.length > 0 ? value : null;
}
