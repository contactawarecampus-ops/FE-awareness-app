import { ExternalLink, MessageCircleQuestion } from "lucide-react";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";

type ResourcesResponse = {
  resources: Array<{
    id: string;
    title: string;
    detail: string;
    url: string | null;
  }>;
};

type FaqResponse = {
  items: Array<{
    id: string;
    question: string;
    answer: string;
    category: string | null;
  }>;
};

export default async function ResourcesPage() {
  const token = await getSessionToken();
  if (!token) redirectToLogin("/resources");

  const [resourcesResult, faqResult] = await Promise.all([
    backendFetch<ResourcesResponse>("/student/resources", { token: token! }),
    backendFetch<FaqResponse>("/student/faq", { token: token! }),
  ]);

  if (
    resourcesResult.status === 401 ||
    faqResult.status === 401 ||
    (!resourcesResult.ok && resourcesResult.status === 403) ||
    (!faqResult.ok && faqResult.status === 403)
  ) {
    redirectToLogin("/resources");
  }

  if (!resourcesResult.ok || !faqResult.ok) {
    return (
      <div className="rounded-2xl border border-apricot/40 bg-apricot-soft p-6 text-apricot-fg">
        Unable to load resources right now.
      </div>
    );
  }

  const resources = resourcesResult.data.resources;
  const faq = faqResult.data.items;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[32px]">
            Resources
          </h1>
          <PrivacyChip label="Private" />
        </div>
        <p className="text-[15px] leading-relaxed text-body">
          Clinician-answered questions and links to real support — none of this
          is tied back to you.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <MessageCircleQuestion className="size-4 text-verdant" />
          <h2 className="text-[13px] font-semibold uppercase tracking-wide text-subtle">
            Answered questions
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          {faq.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-2 rounded-[18px] border border-border bg-card p-5"
            >
              <p className="text-[15px] font-semibold leading-snug text-ink">
                {item.question}
              </p>
              <p className="text-[14px] leading-relaxed text-body">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <ExternalLink className="size-4 text-verdant" />
          <h2 className="text-[13px] font-semibold uppercase tracking-wide text-subtle">
            Helpful links
          </h2>
        </div>
        <ul className="flex flex-col gap-2">
          {resources.map((resource) => (
            <li
              key={resource.id}
              className="flex min-h-12 flex-col justify-center rounded-[14px] border border-border bg-card px-4 py-3"
            >
              <span className="text-[14px] font-semibold text-ink">
                {resource.title}
              </span>
              <span className="text-[13px] text-subtle">{resource.detail}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
