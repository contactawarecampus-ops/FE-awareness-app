import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  FileText,
  Scale,
  ShieldAlert,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Rules for using AwareCampus — accounts, acceptable use, educational disclaimers, intellectual property, and liability.",
};

const SECTIONS: {
  id: string;
  title: string;
  icon: "book" | "file" | "scale" | "shield";
  body: string[];
}[] = [
  {
    id: "agreement",
    title: "Agreement",
    icon: "file",
    body: [
      "By accessing or using AwareCampus (the “Platform”), you agree to these Terms of Use. If you do not agree, do not use the Platform.",
      "These Terms apply to students, college staff, and visitors. Partner colleges may also have a separate pilot or institutional agreement with AwareCampus.",
    ],
  },
  {
    id: "what-we-are",
    title: "What AwareCampus is",
    icon: "book",
    body: [
      "AwareCampus provides privacy-first educational content on topics such as HIV awareness, sexual health, consent, and stigma reduction for campus communities.",
      "The Platform is for learning and institutional programme support only. It is not a medical service, clinic, counselling service, or emergency helpline.",
    ],
  },
  {
    id: "accounts",
    title: "Accounts and access",
    icon: "file",
    body: [
      "You must provide accurate registration details and keep your login credentials confidential. You are responsible for activity under your account.",
      "College staff access is limited to authorised institutional use. Students may join through independent registration or a college invitation, as offered by the Platform.",
      "We may suspend or terminate access if we reasonably believe these Terms have been violated, or to protect users, colleges, or the Platform.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    icon: "shield",
    body: [
      "Use AwareCampus only for lawful, educational purposes. Do not attempt to access another person’s account, scrape or overload the service, reverse engineer the Platform, or interfere with security or privacy controls.",
      "Do not post or transmit content that is abusive, harassing, illegal, or that attempts to identify someone who asked a question anonymously.",
      "Do not use the Platform to collect health data we never ask for (for example HIV status, test results, or sexual history), or to misrepresent certificates or completion status.",
    ],
  },
  {
    id: "certificates",
    title: "Certificates and verification",
    icon: "file",
    body: [
      "Certificates are issued only after the stated course requirements are met (including any required assessment threshold). They confirm educational completion on AwareCampus — not clinical competence, employment fitness, or health status.",
      "Public certificate verification is provided so third parties can check that a code is genuine. Misuse of verification pages or forged codes is prohibited.",
    ],
  },
  {
    id: "content-ip",
    title: "Content and intellectual property",
    icon: "book",
    body: [
      "AwareCampus content, branding, software, and materials are owned by AwareCampus or its licensors and are protected by applicable intellectual property laws.",
      "You may use the Platform for personal learning or authorised institutional programme delivery. You may not copy, redistribute, sell, or create derivative works from Platform materials except as we expressly allow in writing.",
    ],
  },
  {
    id: "disclaimer",
    title: "Educational disclaimer",
    icon: "shield",
    body: [
      "Content is for awareness and education. It does not diagnose conditions, prescribe treatment, or replace advice from a qualified clinician, counsellor, or public-health professional.",
      "If you need urgent help, contact local emergency services or a trusted health provider. AwareCampus is not monitored for crisis response.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    icon: "scale",
    body: [
      "To the fullest extent permitted by law, AwareCampus and its operators are not liable for indirect, incidental, special, consequential, or punitive damages, or for loss of data, profits, or opportunity arising from use of the Platform.",
      "The Platform is provided “as is” and “as available.” We do not warrant uninterrupted access or that content will meet every institutional or regulatory requirement without your own review.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    icon: "file",
    body: [
      "How we collect and use personal data is described separately in our Privacy Policy. By using AwareCampus, you also acknowledge that policy.",
    ],
  },
  {
    id: "changes",
    title: "Changes",
    icon: "file",
    body: [
      "We may update these Terms from time to time. The updated version will be posted on this page with a revised “Last updated” date. Continued use after changes means you accept the revised Terms.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing law",
    icon: "scale",
    body: [
      "These Terms are governed by the laws of India. Courts in Bengaluru, Karnataka shall have exclusive jurisdiction, subject to any mandatory protections that apply to you under applicable law.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    icon: "file",
    body: [
      "Questions about these Terms: contact.awarecampus@gmail.com",
    ],
  },
];

function SectionIcon({
  kind,
}: {
  kind: "book" | "file" | "scale" | "shield";
}) {
  const className = "size-4";
  if (kind === "book") return <BookOpen className={className} />;
  if (kind === "scale") return <Scale className={className} />;
  if (kind === "shield") return <ShieldAlert className={className} />;
  return <FileText className={className} />;
}

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-6">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
          Legal
        </span>
        <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[44px]">
          Terms of Use
        </h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-body">
          The rules for using AwareCampus — for students, college staff, and
          visitors. Plain language first; still binding.
        </p>
        <p className="text-[13px] text-subtle">Last updated: 4 August 2026</p>
      </div>

      <div className="mt-10 flex flex-col gap-5">
        {SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="flex flex-col gap-3 rounded-[20px] border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5">
              <div className="grid size-9 place-items-center rounded-[10px] bg-mint text-verdant">
                <SectionIcon kind={section.icon} />
              </div>
              <h2 className="text-lg font-semibold text-ink">{section.title}</h2>
            </div>
            <div className="flex flex-col gap-3">
              {section.body.map((para) => {
                if (section.id === "privacy") {
                  return (
                    <p
                      key="privacy-link"
                      className="text-[15px] leading-relaxed text-body"
                    >
                      How we collect and use personal data is described
                      separately in our{" "}
                      <Link
                        href="/privacy"
                        className="font-medium text-verdant hover:underline"
                      >
                        Privacy Policy
                      </Link>
                      . By using AwareCampus, you also acknowledge that policy.
                    </p>
                  );
                }
                if (section.id === "contact") {
                  return (
                    <p
                      key="contact-link"
                      className="text-[15px] leading-relaxed text-body"
                    >
                      Questions about these Terms:{" "}
                      <a
                        href="mailto:contact.awarecampus@gmail.com"
                        className="font-medium text-verdant hover:underline"
                      >
                        contact.awarecampus@gmail.com
                      </a>
                    </p>
                  );
                }
                return (
                  <p
                    key={para.slice(0, 48)}
                    className="text-[15px] leading-relaxed text-body"
                  >
                    {para}
                  </p>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-8 text-[13.5px] leading-relaxed text-subtle">
        Looking for how we handle data? See the{" "}
        <Link href="/privacy" className="font-medium text-verdant hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
