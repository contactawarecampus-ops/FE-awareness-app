import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Database,
  FileText,
  Lock,
  MessageCircleQuestion,
  Shield,
  Upload,
} from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/layout/public-chrome";
import { HashScrollOnLoad } from "@/components/layout/hash-scroll";
import { HeroAuthCtas } from "@/components/layout/hero-auth-ctas";
import { Button } from "@/components/ui/button";
import { modules } from "@/lib/data";
import { PRIVACY_ROWS } from "@/lib/privacy-data";

export const metadata: Metadata = {
  title:
    "AwareCampus — Structured student awareness programmes for Indian campuses",
  description:
    "Private, measurable programmes with accreditation-ready outcome reports. First programme: HIV & Sexual Health. Free pilot for Karnataka colleges.",
  openGraph: {
    title:
      "AwareCampus — Structured student awareness programmes for Indian campuses",
    description:
      "Private, measurable programmes with accreditation-ready outcome reports. First programme: HIV & Sexual Health. Free pilot for Karnataka colleges.",
  },
};

const TOTAL_MODULE_MINUTES = modules.reduce((sum, mod) => sum + mod.minutes, 0);

const faqs = [
  {
    q: "What does this cost?",
    a: "Free pilot for Karnataka colleges. No procurement process to start — register and we activate your college admin access.",
  },
  {
    q: "How much work is this for our staff?",
    a: "About ten minutes: upload one CSV of student emails. Reminders are automatic. You export the outcome report when the cohort is done.",
  },
  {
    q: "Can we see individual students' answers or questions?",
    a: "No. Your institution receives completion data only. It never receives — and cannot request — a student's answers or anonymous questions. This is enforced by the data model, not by policy alone.",
  },
  {
    q: "Some of our first-year students are 17. How is that handled?",
    a: "AwareCampus is educational content delivered through the college. Institutions remain responsible for their own consent and safeguarding policies for minors; we do not collect health information from any student.",
  },
  {
    q: "What if a student is distressed by the content — where are they directed?",
    a: "The course is educational and non-clinical. Students who need urgent help should contact a qualified health provider. India's national AIDS helpline is 1097. We recommend colleges also share local ICTC / testing-centre contacts with their cohort.",
  },
  {
    q: "Is it available in Kannada?",
    a: "English is available today. Kannada and other Indian languages are on the roadmap — the language menu shows what's coming.",
  },
  {
    q: "We already run a World AIDS Day event and a Red Ribbon Club. How is this different?",
    a: "An annual event produces photographs. AwareCampus produces measurable, auditable, per-department evidence — completion, learning gain, and verifiable certificates — that your IQAC can file.",
  },
  {
    q: "What exactly do we sign, and where is the data stored?",
    a: "Start with the free pilot registration. Data is stored and processed in India. Terms are governed by Indian law with Bengaluru jurisdiction. Institutional agreements can follow once you decide to continue.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col overflow-x-hidden">
      <HashScrollOnLoad />
      <PublicHeader />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <PrivacySection />
        <InstitutionSection />
        <StudentsSection />
        <WhoBehind />
        <FaqSection />
        <FinalCta />
      </main>
      <PublicFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate -mt-[4.75rem] w-full overflow-hidden bg-gradient-to-b from-[#EAF2FB] via-[#EAF2FB] to-[#D6E6F5] md:min-h-[100dvh] md:bg-[#EAF2FB]">
      {/* Desktop only — drop photo on mobile for LCP (mobile spec TASK 4) */}
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        aria-hidden
      >
        <Image
          src="/hero-desktop-v2.jpg"
          alt=""
          fill
          priority
          quality={65}
          sizes="(max-width: 1280px) 100vw, 1920px"
          className="object-cover object-[center_center] xl:object-[68%_center] 2xl:object-[66%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/25 to-transparent to-[58%]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-start px-4 pb-10 pt-[6.5rem] sm:px-6 sm:pb-12 sm:pt-28 md:min-h-[100dvh] md:justify-center lg:px-8 lg:pb-12 lg:pt-32">
        <div className="flex w-full max-w-xl flex-col gap-3 sm:gap-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-deep sm:text-[12px]">
            Student awareness programmes for Indian campuses
          </p>
          <h1 className="font-display text-[28px] leading-[1.12] tracking-[-0.015em] text-ink sm:text-[42px] md:text-[40px] xl:text-[44px]">
            Run student awareness programmes your campus can actually measure.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-body sm:text-[16.5px]">
            AwareCampus gives colleges private, structured programmes with
            completion tracking and accreditation-ready reports. First
            programme:{" "}
            <span className="font-semibold text-ink">HIV &amp; Sexual Health.</span>
          </p>
          <HeroAuthCtas />
          <p className="hidden text-[13px] leading-relaxed text-subtle sm:block">
            Free pilot for Karnataka colleges · One CSV to start · No
            procurement process
          </p>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    {
      icon: <Lock className="size-4 shrink-0 text-privacy" />,
      label: "No health data ever collected",
    },
    {
      icon: <Database className="size-4 shrink-0 text-verdant" />,
      label: "Data stored in India",
    },
    {
      icon: <FileText className="size-4 shrink-0 text-body" />,
      label: "NAAC & IQAC-ready reports",
    },
  ];

  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.14em] text-[#B4BAC1] md:mb-0 md:hidden">
          Built for institutions
        </span>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-[#B4BAC1] md:block">
            Built for institutions
          </span>
          <ul className="grid grid-cols-1 gap-y-3 sm:grid-cols-2 sm:gap-x-4 md:flex md:flex-wrap md:justify-end md:gap-6">
            {items.map((item) => (
              <li
                key={item.label}
                className="flex items-start gap-2 text-sm leading-snug font-medium text-body"
              >
                {item.icon}
                {item.label}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-subtle sm:hidden">
          Free pilot for Karnataka colleges · One CSV to start · No procurement
          process
        </p>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Invite",
      body: "Upload one CSV of student emails. Ten minutes of one staff member's time.",
      icon: <Upload className="size-5" />,
    },
    {
      title: "Learn",
      body: "Students complete four modules in 45 minutes, privately, on their phones. Reminders are automatic.",
      icon: <Shield className="size-5" />,
    },
    {
      title: "Report",
      body: "Export a signed, department-wise outcome report. Ready for NAAC, IQAC, CSR and your annual report.",
      icon: <FileText className="size-5" />,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-[5.5rem] mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mb-8 max-w-xl sm:mb-10">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
          How it works
        </span>
        <h2 className="mt-2 font-display text-[28px] leading-tight text-ink sm:text-[40px]">
          Three steps. Ten minutes of staff time.
        </h2>
      </div>
      <ol className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-4 md:block">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-verdant md:mb-3">
              {step.icon}
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-[20px] text-ink sm:text-[22px]">
                <span className="tabular-nums text-verdant">
                  {String(i + 1).padStart(2, "0")}
                </span>{" "}
                {step.title}
              </h3>
              <p className="mt-1 text-base leading-relaxed text-body">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function PrivacySection() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8 lg:py-[66px]">
        <div className="flex flex-col gap-5">
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A79EE8]">
            The privacy line
          </span>
          <h2 className="font-display text-[28px] leading-tight sm:text-[38px]">
            We measure learning, not people.
          </h2>
          <p className="max-w-md text-base leading-relaxed text-white/65">
            Your institution receives completion data. It never receives, and
            cannot request, a single student&apos;s answers or questions. This
            is enforced by the data model, not by policy.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button
              className="min-h-12 bg-white text-ink hover:bg-white/90"
              render={<Link href="/privacy" />}
              nativeButton={false}
            >
              Read the privacy page
            </Button>
          </div>
        </div>

        {/* Mobile: stacked lists (TASK 2) */}
        <div className="md:hidden">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-white/45">
            What your college can see
          </h3>
          <ul className="mt-3 space-y-2">
            {PRIVACY_ROWS.filter((r) => r.collegeSees).map((r) => (
              <li key={r.label} className="flex gap-3 text-base text-white">
                <span aria-hidden className="text-[#8FCDB8]">
                  ✓
                </span>
                <span>{r.label}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-xs font-semibold uppercase tracking-wide text-white/45">
            What your college can never see
          </h3>
          <ul className="mt-3 space-y-2">
            {PRIVACY_ROWS.filter((r) => !r.collegeSees).map((r) => (
              <li key={r.label} className="flex gap-3 text-base text-white">
                <span aria-hidden className="text-white/40">
                  ✗
                </span>
                <span>{r.label}</span>
              </li>
            ))}
          </ul>

          <details className="group mt-8 border-t border-white/10 pt-2">
            <summary className="flex min-h-12 cursor-pointer list-none items-center py-3 text-base font-medium marker:content-none [&::-webkit-details-marker]:hidden">
              What AwareCampus itself stores
            </summary>
            <ul className="mt-2 space-y-3 pb-2">
              {PRIVACY_ROWS.map((r) => (
                <li key={r.label} className="text-base">
                  <span className="block text-white/55">{r.label}</span>
                  <span className="font-medium text-[#8FCDB8]">{r.aware}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-hidden rounded-[20px] border border-white/12 bg-white/5 md:block">
          <div className="grid grid-cols-[1.5fr_1fr_1fr] border-b border-white/10 px-5 py-3.5 text-[11px] font-medium uppercase tracking-wider text-white/40">
            <span>Data</span>
            <span className="text-center">Your college</span>
            <span className="text-center">AwareCampus</span>
          </div>
          {PRIVACY_ROWS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[1.5fr_1fr_1fr] items-center border-b border-white/7 px-5 py-3.5 last:border-0"
            >
              <span className="text-[13.5px] text-white">{row.label}</span>
              <span
                className={`text-center text-[13px] font-semibold ${row.college === "Yes" ? "text-[#8FCDB8]" : "text-white/40"}`}
              >
                {row.college}
              </span>
              <span
                className={`text-center text-[13px] font-semibold ${row.aware === "Yes" || row.aware === "Text only" ? "text-[#8FCDB8]" : "text-white/40"}`}
              >
                {row.aware}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstitutionSection() {
  return (
    <section
      id="colleges"
      className="scroll-mt-[5.5rem] bg-canvas px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
            What your institution gets
          </span>
          <h2 className="mt-2 font-display text-[28px] leading-tight text-ink sm:text-[40px]">
            The evidence your IQAC already needs.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-body">
            Every AwareCampus programme produces a department-wise outcome
            report with completion rates, learning gain and verifiable
            certificates — structured for{" "}
            <span className="font-semibold text-ink">NAAC Criterion 5.1</span>{" "}
            (capacity building — health and hygiene),{" "}
            <span className="font-semibold text-ink">7.1.1</span> (gender
            sensitisation) and{" "}
            <span className="font-semibold text-ink">7.1.11</span>{" "}
            (commemorative days). Aggregate only. No student is identifiable.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
          {/* Report card — no absolute overlap (TASK 1) */}
          <div className="rounded-[20px] border border-border bg-card p-5 sm:p-7">
            <figure className="mb-5 md:hidden">
              <Image
                src="/sample-report-page1.png"
                alt="First page of an AwareCampus outcome report showing completion rate and department breakdown"
                width={720}
                height={1000}
                className="h-auto w-full rounded-lg border border-black/10 shadow-sm"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <figcaption className="mt-2 text-sm text-subtle">
                This is what your IQAC receives.
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_200px] md:items-start">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-verdant">
                  This is what your IQAC receives
                </p>
                <h3 className="mt-3 font-display text-[24px] leading-tight text-ink sm:text-[26px]">
                  Sample outcome report
                </h3>
                <p className="mt-3 text-base leading-relaxed text-body">
                  Department breakdowns, funnel analytics, recommendations, and
                  signature blocks for Principal and IQAC Coordinator — ready to
                  file.
                </p>
                <Link
                  href="/sample-report"
                  className="mt-6 inline-flex min-h-12 items-center gap-2 text-base font-semibold text-verdant hover:underline"
                >
                  See a sample report
                  <FileText className="size-4" />
                </Link>
              </div>

              <div
                className="hidden h-auto w-full rounded-lg border border-border bg-white p-3 shadow-sm md:block"
                aria-hidden
              >
                <div className="h-2 w-16 rounded bg-deep/20" />
                <div className="mt-3 h-2 w-full rounded bg-border" />
                <div className="mt-2 h-2 w-[85%] rounded bg-border" />
                <div className="mt-4 grid grid-cols-3 gap-1.5">
                  <div className="h-10 rounded bg-mint" />
                  <div className="h-10 rounded bg-mint" />
                  <div className="h-10 rounded bg-mint" />
                </div>
                <div className="mt-3 h-2 w-full rounded bg-border" />
                <div className="mt-2 h-2 w-[70%] rounded bg-border" />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-[20px] border border-border bg-card p-5 sm:p-7">
            <div>
              <h3 className="text-[17px] font-semibold text-ink">
                Certificates that survive an audit
              </h3>
              <p className="mt-2 text-base leading-relaxed text-body">
                Every certificate is individually verifiable on a public page —
                proof the system is real when an assessor asks.
              </p>
            </div>
            <Button
              variant="outline"
              className="min-h-12 w-fit rounded-xl"
              render={<Link href="/verify" />}
              nativeButton={false}
            >
              Verify a certificate
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function StudentsSection() {
  return (
    <section
      id="students"
      className="scroll-mt-[5.5rem] mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-lg">
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
            What students get
          </span>
          <h2 className="mt-2 font-display text-[28px] leading-tight text-ink sm:text-[40px]">
            Four modules. ~{TOTAL_MODULE_MINUTES} minutes. Completely private.
          </h2>
        </div>
        <p className="max-w-xs text-base leading-relaxed text-subtle">
          First programme: HIV &amp; Sexual Health — plain language, honest
          minute counts, and a verifiable certificate.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {modules.map((mod, i) => {
          const last = i === modules.length - 1;
          return (
            <div
              key={mod.id}
              className={
                last
                  ? "flex min-h-[160px] flex-col gap-2 rounded-[18px] bg-deep p-5"
                  : "flex min-h-[160px] flex-col gap-2 rounded-[18px] border border-border bg-card p-5"
              }
            >
              <span
                className={`font-mono text-[11px] font-medium ${last ? "text-[#8FCDB8]" : "text-verdant"}`}
              >
                0{mod.number}
              </span>
              <span
                className={`text-base font-semibold leading-snug ${last ? "text-white" : "text-ink"}`}
              >
                {mod.title}
              </span>
              <p
                className={`flex-1 text-sm leading-relaxed ${last ? "text-white/70" : "text-subtle"}`}
              >
                {mod.description}
              </p>
              <span
                className={`text-xs ${last ? "text-white/55" : "text-[#8A939C]"}`}
              >
                {mod.minutes} min
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="flex gap-4 rounded-[18px] border border-border bg-card p-5">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-privacy-soft text-privacy">
            <MessageCircleQuestion className="size-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-ink">
              Ask anything anonymously
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              The anonymous question channel lets students get answers without
              attaching their name — a course finishes once; this is why they
              come back.
            </p>
          </div>
        </div>
        <div className="flex gap-4 rounded-[18px] border border-border bg-card p-5">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-verdant">
            <Award className="size-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-ink">
              Verifiable certificate
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Complete the modules, pass the assessment, and receive a
              certificate anyone can check at awarecampus.com/verify.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Button
          className="min-h-12 rounded-xl"
          render={<Link href="/register" />}
          nativeButton={false}
        >
          Start the course
        </Button>
      </div>
    </section>
  );
}

function WhoBehind() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
          Who&apos;s behind this
        </span>
        <h2 className="mt-2 max-w-lg font-display text-[28px] leading-tight text-ink sm:text-[34px]">
          Built in India for Indian campuses.
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Data residency",
              body: "Student and institutional data are stored and processed in India.",
            },
            {
              title: "Content updates",
              body: "Lessons are revised when national public-health guidance changes.",
            },
            {
              title: "Educational only",
              body: "AwareCampus does not diagnose, treat, or replace a clinician. Helpline: 1097.",
            },
          ].map((item) => (
            <li key={item.title} className="flex flex-col gap-1.5">
              <span className="text-base font-semibold text-ink">
                {item.title}
              </span>
              <span className="text-sm leading-relaxed text-body">
                {item.body}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-subtle">
          Questions?{" "}
          <a
            href="mailto:hello@awarecampus.com"
            className="font-medium text-verdant hover:underline"
          >
            hello@awarecampus.com
          </a>
        </p>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <h2 className="font-display text-[28px] leading-tight text-ink sm:text-[40px]">
        Questions colleges actually ask
      </h2>
      <div className="mt-8 border-y border-border">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group border-b border-border last:border-b-0"
          >
            <summary className="flex min-h-12 w-full cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="min-w-0">{item.q}</span>
              <span
                aria-hidden
                className="shrink-0 text-subtle transition-transform group-open:rotate-180"
              >
                ⌄
              </span>
            </summary>
            <div className="pb-4 text-base leading-relaxed text-body">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-mint">
      <div className="mx-auto flex max-w-6xl flex-col items-stretch gap-6 px-4 py-14 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-[28px] text-ink sm:text-[34px]">
            Request a free pilot for your campus.
          </h2>
          <p className="mt-2 max-w-md text-base text-body">
            Free for Karnataka colleges. One CSV to invite students. Export the
            report your committee needs.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            size="lg"
            className="min-h-12 w-full rounded-xl px-6 sm:w-auto"
            render={<Link href="/contact" />}
            nativeButton={false}
          >
            Request a free pilot
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="min-h-12 w-full rounded-xl bg-card px-6 sm:w-auto"
            render={<Link href="/sample-report" />}
            nativeButton={false}
          >
            See a sample report
          </Button>
        </div>
      </div>
    </section>
  );
}
