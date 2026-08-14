import Link from "next/link";

export function PageIntro({
  kicker,
  title,
  updated,
  back = false,
  children,
}: {
  kicker?: string;
  title: string;
  updated?: string;
  back?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div>
      {back ? (
        <Link
          href="/"
          className="text-sm text-subtle transition-colors hover:text-ink"
        >
          ← Back to home
        </Link>
      ) : null}
      {kicker ? (
        <p
          className={`text-sm font-bold uppercase tracking-[0.08em] text-verdant ${back ? "mt-6" : ""}`}
        >
          {kicker}
        </p>
      ) : null}
      <h1
        className={`font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl ${
          kicker ? "mt-4" : back ? "mt-6" : ""
        }`}
      >
        {title}
      </h1>
      {children ? (
        <div className="mt-4 max-w-2xl space-y-3 text-[15px] leading-relaxed text-body">
          {children}
        </div>
      ) : null}
      {updated ? (
        <p className="mt-4 text-sm text-subtle">Last updated: {updated}</p>
      ) : null}
    </div>
  );
}
