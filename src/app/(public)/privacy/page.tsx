import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Eye,
  Lock,
  ShieldCheck,
  ShieldQuestion,
  UserRound,
} from "lucide-react";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { PrivacyDataControls } from "@/components/privacy/privacy-data-controls";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AwareCampus collects, uses, and protects your data — and what we never ask for.",
};

const NEVER_COLLECT = [
  "HIV status",
  "Medical records",
  "Test results",
  "Sexual history",
  "Contact lists",
  "Photos",
  "Live location",
] as const;

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-6">
        <PrivacyChip label="Privacy Policy" />
        <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[44px]">
          Your privacy comes first.
        </h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-body">
          At <span className="font-semibold text-ink">AwareCampus</span>,
          privacy isn&apos;t an afterthought—it&apos;s part of how the platform
          is designed.
        </p>
        <p className="max-w-2xl text-[16px] leading-relaxed text-body">
          We collect only the information needed to provide your learning
          experience. We never collect information about your personal health or
          medical history, and we never sell your data.
        </p>
        <p className="text-[13px] text-subtle">Last updated: August 2026</p>
      </div>

      <div className="mt-10 flex flex-col gap-6">
        {/* What we collect */}
        <section className="flex flex-col gap-5 rounded-[20px] border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-[10px] bg-mint text-verdant">
              <ShieldCheck className="size-4" />
            </div>
            <h2 className="text-lg font-semibold text-ink">What we collect</h2>
          </div>

          <CollectBlock
            title="Account information"
            items={["Name", "Email address", "College or institution"]}
            detail="We use this to create your account, verify your institution, and issue certificates after course completion."
          />
          <CollectBlock
            title="Learning information"
            items={[
              "Course progress",
              "Assessment scores",
              "Certificate status",
            ]}
            detail="This helps you continue where you left off and allows institutions to measure programme completion in aggregate."
          />
          <CollectBlock
            title="Optional profile information"
            items={["Department", "Year of study", "Preferred language"]}
            detail="Providing this information is optional. If shared, it is used only for aggregated reporting and to improve your learning experience."
          />
        </section>

        {/* What we never collect */}
        <section className="flex flex-col gap-4 rounded-[20px] border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-[10px] bg-privacy-soft text-privacy-fg">
              <Lock className="size-4" />
            </div>
            <h2 className="text-lg font-semibold text-ink">
              What we never collect
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-body">
            AwareCampus does <span className="font-semibold text-ink">not</span>{" "}
            ask for or store:
          </p>
          <div className="flex flex-wrap gap-2">
            {NEVER_COLLECT.map((item) => (
              <span
                key={item}
                className="rounded-full bg-privacy-soft px-3.5 py-2 text-[13px] font-medium text-privacy-fg"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="text-[15px] leading-relaxed text-body">
            Your health information belongs to you—not to us.
          </p>
        </section>

        {/* Anonymous questions */}
        <section className="flex flex-col gap-4 rounded-[20px] bg-ink p-6 text-white sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-[10px] bg-white/10 text-[#A79EE8]">
              <ShieldQuestion className="size-4" />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A79EE8]">
              Anonymous questions
            </span>
          </div>
          <h2 className="font-display text-[28px] leading-tight sm:text-[32px]">
            Stored separately from your learning account.
          </h2>
          <p className="text-[15px] leading-relaxed text-white/65">
            Privacy is especially important when asking sensitive questions.
            Questions submitted through our anonymous feature are stored
            separately from your learning account.
          </p>
          <p className="text-[15px] font-medium text-white">That means:</p>
          <ul className="flex flex-col gap-2 text-[15px] leading-relaxed text-white/80">
            <li>Your question is not linked to your name.</li>
            <li>Your account is not linked to your question.</li>
            <li>There is no shared identifier that connects the two.</li>
          </ul>
          <p className="text-[15px] leading-relaxed text-white/65">
            This separation is intentional and forms part of AwareCampus&apos;
            privacy-first design.
          </p>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <SeparationCard
              title="Learning identity"
              items={[
                "Name and email",
                "Module progress",
                "Quiz scores",
                "Certificate status",
              ]}
              tone="verdant"
            />
            <SeparationCard
              title="Question record"
              items={[
                "Question text only",
                "No name attached",
                "No account link",
                "No join key exists",
              ]}
              tone="privacy"
            />
          </div>
        </section>

        {/* How we use */}
        <section className="flex flex-col gap-4 rounded-[20px] border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-[10px] bg-mint text-verdant">
              <BookOpen className="size-4" />
            </div>
            <h2 className="text-lg font-semibold text-ink">
              How we use your information
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-body">
            We use your information only to:
          </p>
          <ul className="flex flex-col gap-2 text-[15px] leading-relaxed text-body">
            <Bullet>Create and manage your account</Bullet>
            <Bullet>Track your learning progress</Bullet>
            <Bullet>Generate certificates</Bullet>
            <Bullet>Improve educational content</Bullet>
            <Bullet>
              Produce anonymous, aggregate reports for participating institutions
            </Bullet>
          </ul>
          <p className="text-[15px] leading-relaxed text-body">
            We do <span className="font-semibold text-ink">not</span> use your
            information for advertising or marketing.
          </p>
        </section>

        {/* Who can see */}
        <section className="flex flex-col gap-5 rounded-[20px] border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-[10px] bg-mint text-verdant">
              <Eye className="size-4" />
            </div>
            <h2 className="text-lg font-semibold text-ink">
              Who can see your data?
            </h2>
          </div>

          <AudienceBlock
            title="You"
            detail="You can access your own learning progress and certificates at any time."
          />
          <AudienceBlock
            title="Your institution"
            detail="Your college or university may see programme-level statistics such as number of students enrolled, completion rates, and overall assessment performance. They cannot view anonymous questions or access personal health information."
          />
          <AudienceBlock
            title="AwareCampus"
            detail="Only authorised team members who need access to operate and support the platform can access personal information."
          />
        </section>

        {/* Your choices */}
        <section className="flex flex-col gap-4 rounded-[20px] border border-border bg-mint p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-[10px] bg-card text-verdant">
              <UserRound className="size-4" />
            </div>
            <h2 className="text-lg font-semibold text-ink">Your choices</h2>
          </div>
          <p className="text-[15px] leading-relaxed text-body">
            You remain in control of your data. You can export your personal
            data, request correction of inaccurate information, or permanently
            delete your account.
          </p>
          <p className="text-[14px] leading-relaxed text-subtle">
            To make a request, sign in below or contact our support team.
          </p>
          <PrivacyDataControls variant="card" />
        </section>

        {/* Security */}
        <section className="flex flex-col gap-3 rounded-[20px] border border-border bg-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-ink">Security</h2>
          <p className="text-[15px] leading-relaxed text-body">
            We use industry-standard security practices to protect your
            information from unauthorised access, alteration, or disclosure.
          </p>
          <p className="text-[15px] leading-relaxed text-body">
            While no online system can guarantee absolute security, protecting
            your privacy is one of our highest priorities.
          </p>
        </section>

        {/* Educational notice */}
        <section className="flex flex-col gap-3 rounded-[20px] border border-destructive/30 bg-destructive/10 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-ink">Educational notice</h2>
          <p className="text-[15px] leading-relaxed text-body">
            AwareCampus provides educational content to improve awareness and
            understanding.
          </p>
          <p className="text-[15px] leading-relaxed text-body">
            The platform does{" "}
            <span className="font-semibold text-ink">not</span> diagnose medical
            conditions, provide medical advice, or replace consultation with a
            qualified healthcare professional.
          </p>
        </section>

        {/* Contact */}
        <section className="flex flex-col gap-3 rounded-[20px] border border-border bg-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-ink">Contact us</h2>
          <p className="text-[15px] leading-relaxed text-body">
            If you have questions about this Privacy Policy or how we handle
            your information, please contact us at:
          </p>
          <p className="text-[15px] text-body">
            <a
              href="mailto:privacy@awarecampus.com"
              className="font-semibold text-verdant hover:underline"
            >
              privacy@awarecampus.com
            </a>
            {" "}
            or through our{" "}
            <Link
              href="/contact"
              className="font-semibold text-verdant hover:underline"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

function CollectBlock({
  title,
  items,
  detail,
}: {
  title: string;
  items: string[];
  detail: string;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-border bg-canvas p-4 sm:p-5">
      <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
      <ul className="flex flex-col gap-1 text-[14px] text-body">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-verdant" aria-hidden>
              •
            </span>
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-1 text-[14px] leading-relaxed text-subtle">{detail}</p>
    </div>
  );
}

function AudienceBlock({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-border bg-canvas p-4 sm:p-5">
      <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
      <p className="text-[14px] leading-relaxed text-subtle">{detail}</p>
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <span className="text-verdant" aria-hidden>
        •
      </span>
      <span>{children}</span>
    </li>
  );
}

function SeparationCard({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "verdant" | "privacy";
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/12 bg-white/5 p-5">
      <span
        className={`text-[13px] font-semibold ${tone === "verdant" ? "text-[#8FCDB8]" : "text-[#A79EE8]"}`}
      >
        {title}
      </span>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="text-[14px] text-white/80">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
