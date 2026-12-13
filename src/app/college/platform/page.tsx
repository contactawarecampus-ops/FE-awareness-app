import Link from "next/link";
import { redirect } from "next/navigation";
import { BrandLockup } from "@/components/brand/logo";
import { backendFetch } from "@/lib/server/backend";
import {
  clearCollegeSessionCookie,
  getCollegeSessionToken,
} from "@/lib/server/college-session";
import { Dashboard } from "./dashboard";
import type { Institution } from "./rollout";

export const metadata = { title: "Super admin · AwareCampus" };

async function signOut() {
  "use server";
  await clearCollegeSessionCookie();
  redirect("/college/login?next=/college/platform");
}

export default async function PlatformPage() {
  const token = await getCollegeSessionToken();
  if (!token) redirect("/college/login?next=/college/platform");
  const result = await backendFetch<{
    institutions: Institution[];
    generatedAt: string;
  }>("/admin/dashboard", { token });
  if (!result.ok && result.status === 403) redirect("/college");
  return (
    <main className="min-h-dvh bg-canvas text-body">
      <header className="flex items-center justify-between border-b border-border bg-card px-5 py-4 sm:px-10">
        <BrandLockup size="sm" />
        <form action={signOut}>
          <button className="text-sm font-medium text-verdant">Sign out</button>
        </form>
      </header>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-10">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-verdant">
            Super admin
          </p>
          <h1 className="my-2 font-display text-3xl text-ink sm:text-4xl">
            Platform overview
          </h1>
          {result.ok && (
            <p className="text-sm text-subtle">
              Partner institutions · All time · Updated{" "}
              {new Date(result.data.generatedAt).toLocaleString("en-IN", {
                timeZone: "Asia/Kolkata",
              })}{" "}
              IST
            </p>
          )}
        </div>
        {result.ok ? (
          <Dashboard institutions={result.data.institutions} />
        ) : result.status === 401 ? (
          <form action={signOut}>
            Your session expired.{" "}
            <button className="underline">Sign in again</button>
          </form>
        ) : (
          <p role="alert">
            Platform data is unavailable.{" "}
            <Link href="/college/platform" className="underline">
              Retry
            </Link>
          </p>
        )}
      </div>
    </main>
  );
}
