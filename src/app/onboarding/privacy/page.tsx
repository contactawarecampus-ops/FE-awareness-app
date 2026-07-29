import type { Metadata } from "next";
import Link from "next/link";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Privacy contract",
  description: "What your college sees — and what stays private.",
};

const sees = [
  {
    title: "That you finished",
    detail: "Your name on a completion list and your certificate code.",
  },
  {
    title: "Aggregate progress",
    detail: "Department-level stats with no individual names attached.",
  },
];

const neverSees = [
  {
    title: "Your quiz answers",
    detail: "Wrong answers, retries, and scores stay between you and the app.",
  },
  {
    title: "Your anonymous questions",
    detail: "Stored separately with no link back to your account.",
  },
  {
    title: "Health information",
    detail: "We never ask for HIV status, test results, or sexual history.",
  },
];

export default function OnboardingPrivacyPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-ink text-white">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-4 py-10 sm:px-6">
        <div className="mb-8 flex items-center justify-between gap-4">
          <span className="text-[12px] font-medium text-white/50">
            Step 2 of 4
          </span>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-1 w-8 rounded-full ${step <= 2 ? "bg-verdant" : "bg-white/15"}`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[12.5px] font-medium text-[#A79EE8]">
            <Lock className="size-3.5" />
            Privacy contract
          </div>
          <h1 className="font-display text-[32px] leading-tight sm:text-[38px]">
            Here&apos;s what your college can see.
          </h1>
          <p className="text-[15px] leading-relaxed text-white/65">
            Read it once. You can reopen this any time from the lock icon in the
            app.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          <section className="flex flex-col gap-3">
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-[#8FCDB8]">
              Your college sees
            </h2>
            {sees.map((item) => (
              <PrivacyRow key={item.title} yes title={item.title} detail={item.detail} />
            ))}
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-[#A79EE8]">
              Your college never sees
            </h2>
            {neverSees.map((item) => (
              <PrivacyRow key={item.title} title={item.title} detail={item.detail} />
            ))}
          </section>
        </div>

        <div className="mt-auto flex flex-col gap-4 pt-10">
          <Button className="h-12 min-h-12 rounded-xl bg-white text-[15px] text-ink hover:bg-white/90" render={<Link href="/onboarding/language" />} nativeButton={false}>Got it</Button>
          <p className="text-center text-[13px] text-white/45">
            Full details on{" "}
            <Link href="/privacy" className="text-[#A79EE8] hover:underline">
              the privacy page
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

function PrivacyRow({
  title,
  detail,
  yes = false,
}: {
  title: string;
  detail: string;
  yes?: boolean;
}) {
  return (
    <div className="flex gap-3 rounded-2xl border border-white/12 bg-white/5 p-4">
      <div
        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white ${yes ? "bg-verdant" : "bg-privacy"}`}
      >
        {yes ? "✓" : "×"}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[15px] font-semibold text-white">{title}</span>
        <span className="text-[13px] leading-relaxed text-white/55">{detail}</span>
      </div>
    </div>
  );
}
