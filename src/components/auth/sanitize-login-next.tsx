"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  sanitizeLoginNextParam,
  type NextSanitizeMode,
} from "@/lib/auth/routing";

/**
 * Client-side belt-and-suspenders: strip or canonicalize `?next=` on login pages
 * so unsafe values never linger in the address bar (middleware also enforces this).
 */
export function SanitizeLoginNext({ mode }: { mode: NextSanitizeMode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const raw = searchParams.get("next");
    const result = sanitizeLoginNextParam(raw, mode);
    if (result.action === "absent" || result.action === "keep") return;

    const params = new URLSearchParams(searchParams.toString());
    if (result.action === "strip") {
      params.delete("next");
    } else {
      params.set("next", result.next);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  }, [mode, pathname, router, searchParams]);

  return null;
}
