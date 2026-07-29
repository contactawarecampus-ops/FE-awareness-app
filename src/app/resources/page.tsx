import { ExternalLink, MessageCircleQuestion } from "lucide-react";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { ANSWERED_QUESTIONS, RESOURCES } from "@/lib/data";

export default function ResourcesPage() {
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
          {ANSWERED_QUESTIONS.map((item) => (
            <article
              key={item.q}
              className="flex flex-col gap-2 rounded-[18px] border border-border bg-card p-5"
            >
              <p className="text-[15px] font-semibold leading-snug text-ink">
                {item.q}
              </p>
              <p className="text-[14px] leading-relaxed text-body">{item.a}</p>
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
          {RESOURCES.map((resource) => (
            <li
              key={resource.title}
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
