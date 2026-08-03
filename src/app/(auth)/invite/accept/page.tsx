import { AcceptInviteForm } from "@/components/auth/accept-invite-form";

export const dynamic = "force-dynamic";

export default async function AcceptInvitePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;
  const token = params.token?.trim() ?? "";

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center gap-6 px-4 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-[28px] text-ink">Accept your invite</h1>
        <p className="text-[14px] text-body">
          Your college invited you to AwareCampus. Set your name and password to
          get started.
        </p>
      </header>
      <AcceptInviteForm initialToken={token} />
    </main>
  );
}
