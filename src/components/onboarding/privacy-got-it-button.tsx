"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api/client";
import type { PublicStudent } from "@/lib/api/types";
import { useAuth } from "@/components/auth/auth-provider";

export function PrivacyGotItButton() {
  const router = useRouter();
  const { setStudent } = useAuth();
  const [pending, setPending] = useState(false);

  async function onClick() {
    setPending(true);
    try {
      const student = await api.patch<PublicStudent>(
        "/api/bff/student/preferences",
        { privacyContractAccepted: true },
      );
      setStudent(student);
      router.push("/onboarding/language");
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof ApiError
          ? err.message
          : "Could not save privacy acknowledgement",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <Button
      type="button"
      disabled={pending}
      onClick={onClick}
      className="h-12 min-h-12 rounded-xl bg-white text-[15px] text-ink hover:bg-white/90"
    >
      {pending ? "Saving…" : "Got it"}
    </Button>
  );
}
