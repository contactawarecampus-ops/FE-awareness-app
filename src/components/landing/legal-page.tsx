import type { ReactNode } from "react";
import Link from "next/link";

export function LegalPage({
  kicker,
  title,
  updated,
  intro,
  children,
}: {
  kicker: string;
  title: string;
  updated: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="bg-white text-black">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <Link
          href="/"
          className="text-sm text-black/55 transition-colors hover:text-black"
        >
          ← Back to home
        </Link>

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.08em] text-verdant">
          {kicker}
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-black/55">Last updated: {updated}</p>

        <div className="mt-6 space-y-3 text-[15px] leading-relaxed text-black">
          {intro}
        </div>

        <div className="mt-12 space-y-10 text-[15px] leading-relaxed text-black [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-black [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-[16px] [&_h3]:font-bold [&_h3]:text-black [&_a]:font-medium [&_a]:text-verdant [&_a]:underline-offset-4 hover:[&_a]:underline [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_p+p]:mt-3">
          {children}
        </div>
      </div>
    </article>
  );
}
