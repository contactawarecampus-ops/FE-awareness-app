import Link from "next/link";
import { BrandLockup } from "@/components/brand/logo";

export default function CollegeAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-10 sm:px-6">
        <Link href="/" className="mb-10 inline-flex w-fit" aria-label="AwareCampus home">
          <BrandLockup size="xl" href={false} theme="college" />
        </Link>
        <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
          College staff
        </p>
        <div className="flex flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}
