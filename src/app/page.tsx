import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Building2, Check, FileText, Lock, Shield, Stethoscope, TrendingUp, User } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/layout/public-chrome";
import { BrandLockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { modules } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PublicHeader />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <ModulesSection />
        <PrivacySection />
        <BuiltForImpact />
        <PilotCta />
      </main>
      <PublicFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F6E8E0]">
      {/* Mobile & tablet — portrait art, figure anchored low */}
      <div className="pointer-events-none absolute inset-0 lg:hidden" aria-hidden>
        <Image
          src="/hero-mobile.png"
          alt=""
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 1px"
          className="object-cover object-[58%_78%] sm:object-[50%_72%] md:object-[48%_68%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8EEE8] via-[#F8EEE8]/78 to-transparent to-[58%]" />
        <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#8B3A4A]/35 via-[#C45A6A]/10 to-transparent" />
      </div>

      {/* Desktop — landscape art, figure on the right */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        <Image
          src="/hero-desktop.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 100vw, 1px"
          className="object-cover object-[74%_center] xl:object-[70%_center] 2xl:object-[68%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7EDE6] via-[#F7EDE6]/72 to-transparent to-[62%]" />
      </div>

      <div className="relative mx-auto flex min-h-[min(100dvh,820px)] max-w-6xl flex-col justify-start px-4 pb-36 pt-9 sm:min-h-[640px] sm:px-6 sm:pb-40 sm:pt-12 md:min-h-[580px] md:justify-center md:pb-24 md:pt-14 lg:min-h-[560px] lg:px-8 lg:py-20 xl:min-h-[620px]">
        <div className="flex w-full max-w-xl flex-col gap-5 sm:gap-6">
          <div className="inline-flex max-w-full w-fit items-center gap-1.5 rounded-full bg-privacy-soft/95 px-3 py-2 text-[12px] font-medium text-privacy-fg backdrop-blur-sm sm:px-3.5 sm:text-[12.5px]">
            <Lock className="size-3.5 shrink-0" />
            <span className="leading-snug">
              Your college sees that you finished. Never what you asked.
            </span>
          </div>
          <h1 className="font-display text-[34px] leading-[1.08] tracking-[-0.015em] text-ink sm:text-[48px] md:text-[52px] lg:text-[56px] xl:text-[62px]">
            Everything you were
            <br className="hidden sm:block" /> never told, explained
            <br className="hidden sm:block" />{" "}
            <em className="text-verdant not-italic sm:italic">without judgement.</em>
          </h1>
          <p className="max-w-md text-[15.5px] leading-relaxed text-body sm:text-[17px] lg:text-[17.5px]">
            A 50-minute course on HIV, sexual health, consent and stigma —
            medically reviewed, free through your college, and completely private.
            Finish it and you earn a verifiable certificate.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              className="h-12 w-full rounded-xl px-5 text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)] sm:h-14 sm:w-auto sm:px-6 sm:text-[15.5px]"
              render={<Link href="/register" />}
              nativeButton={false}
            >
              Start with your college email
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 w-full rounded-xl bg-card/90 px-5 text-[15px] backdrop-blur-sm sm:h-14 sm:w-auto sm:px-6 sm:text-[15.5px]"
              render={<Link href="/#colleges" />}
              nativeButton={false}
            >
              I&apos;m a college →
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-0.5 sm:gap-6">
            <Stat value="50 min" label="Four modules, bite-sized" />
            <div className="hidden h-8 w-px bg-border/80 sm:block" />
            <Stat value="0" label="Health questions asked of you" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:gap-1">
      <span className="font-display text-[22px] leading-none text-ink sm:text-[26px]">
        {value}
      </span>
      <span className="text-[11px] text-[#8A939C] sm:text-xs">{label}</span>
    </div>
  );
}

function TrustStrip() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#B4BAC1]">
          Built to satisfy
        </span>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <TrustItem icon={<Lock className="size-4 text-privacy" />} label="No judgement. No stigma." />
          <TrustItem icon={<Stethoscope className="size-4 text-verdant" />} label="Built with medical experts" />
          <TrustItem icon={<Shield className="size-4 text-body" />} label="Privacy-first by design" />
        </div>
      </div>
    </section>
  );
}

function TrustItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 text-[13px] font-medium text-body">
      {icon}
      {label}
    </div>
  );
}

function ModulesSection() {
  return (
    <section id="students" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 className="max-w-md font-display text-[32px] leading-tight text-ink sm:text-[40px]">
          Four modules. One certificate. Nothing on your record.
        </h2>
        <p className="max-w-xs text-[15px] leading-relaxed text-subtle">
          Each lesson is a few minutes of plain language plus one thing to do —
          a scenario, a myth to sort, a choice to make.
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
                  ? "flex min-h-[206px] flex-col gap-3 rounded-[18px] bg-deep p-6"
                  : "flex min-h-[206px] flex-col gap-3 rounded-[18px] border border-border bg-card p-6"
              }
            >
              <span
                className={`font-mono text-[11px] font-medium ${last ? "text-[#8FCDB8]" : "text-verdant"}`}
              >
                0{mod.number}
              </span>
              <span className={`text-[17px] font-semibold leading-snug ${last ? "text-white" : "text-ink"}`}>
                {mod.title}
              </span>
              <p className={`flex-1 text-[13.5px] leading-relaxed ${last ? "text-white/70" : "text-subtle"}`}>
                {mod.description}
              </p>
              <span className={`text-xs ${last ? "text-white/55" : "text-[#8A939C]"}`}>
                {mod.lessonsTotal} lessons · {mod.minutes} min
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PrivacySection() {
  const rows = [
    ["That you completed the course", "Yes", "Yes"],
    ["Your individual quiz answers", "No", "Yes"],
    ["Questions you ask anonymously", "No", "Text only"],
    ["HIV status, test results, history", "Never", "Never asked"],
    ["A public ranking of students", "Never", "Never built"],
  ];

  return (
    <section id="colleges" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8 lg:py-[66px]">
        <div className="flex flex-col gap-5">
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A79EE8]">
            The privacy line
          </span>
          <h2 className="font-display text-[32px] leading-tight sm:text-[38px]">
            We measure learning, not people.
          </h2>
          <p className="max-w-md text-[15.5px] leading-relaxed text-white/65">
            AwareCampus never asks for HIV status, test results, sexual history or
            medical records. Your learning identity and your anonymous questions
            are stored separately and cannot be joined.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button className="bg-white text-ink hover:bg-white/90" render={<Link href="/privacy" />} nativeButton={false}>Read the privacy page</Button>
            <Button variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10" render={<Link href="/profile" />} nativeButton={false}>Export or delete my data</Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-[20px] border border-white/12 bg-white/5">
          <div className="grid grid-cols-[1.5fr_1fr_1fr] border-b border-white/10 px-5 py-3.5 text-[11px] font-medium uppercase tracking-wider text-white/40">
            <span>Data</span>
            <span className="text-center">Your college</span>
            <span className="text-center">AwareCampus</span>
          </div>
          {rows.map(([data, college, kw]) => (
            <div
              key={data}
              className="grid grid-cols-[1.5fr_1fr_1fr] items-center border-b border-white/7 px-5 py-3.5 last:border-0"
            >
              <span className="text-[13.5px] text-white">{data}</span>
              <span className={`text-center text-[13px] font-semibold ${college === "Yes" ? "text-[#8FCDB8]" : "text-white/40"}`}>
                {college}
              </span>
              <span className={`text-center text-[13px] font-semibold ${kw === "Yes" || kw === "Text only" ? "text-[#8FCDB8]" : "text-white/40"}`}>
                {kw}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuiltForImpact() {
  return (
    <section className="bg-canvas px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
          <span className="mb-4 inline-flex rounded-full bg-privacy-soft px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-privacy-fg">
            Built for impact
          </span>
          <h2 className="font-display text-[32px] leading-tight text-ink sm:text-[40px] lg:text-[44px]">
            Real awareness.{" "}
            <span className="text-verdant">Real benefits.</span>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-body sm:text-[16px]">
            AwareCampus makes a difference for students today and strengthens
            institutions for tomorrow.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {/* For Students */}
          <article className="grid overflow-hidden rounded-[24px] bg-[#F3F0FB] shadow-[0_10px_30px_rgba(16,21,28,0.05)] sm:grid-cols-[1.1fr_0.9fr] sm:items-stretch">
            <div className="flex flex-col p-6 sm:p-8 sm:pr-3">
              <div className="mb-6 flex items-center gap-3.5">
                <div className="grid size-12 shrink-0 place-items-center rounded-full bg-privacy text-white">
                  <User className="size-5" strokeWidth={2.25} />
                </div>
                <div>
                  <h3 className="text-[18px] font-semibold text-ink sm:text-[20px]">
                    For Students
                  </h3>
                  <p className="mt-0.5 text-[14px] font-semibold text-privacy-fg sm:text-[15px]">
                    Stay aware. Stay safe.
                  </p>
                </div>
              </div>

              <ul className="flex flex-col">
                <ImpactFeature
                  icon={<BookOpen className="size-[18px] text-privacy-fg" />}
                  iconClass="bg-[#E8E2F6]"
                  title="Learn what every student should know."
                  body="Practical, medically reviewed lessons that help you make safer choices."
                  className="border-b border-privacy/12 pb-5"
                />
                <ImpactFeature
                  icon={<Award className="size-[18px] text-privacy-fg" />}
                  iconClass="bg-[#E8E2F6]"
                  title="Learn. Assess. Achieve."
                  body="Complete the course, pass the assessment, and receive a verifiable certificate."
                  className="pt-5"
                />
              </ul>
            </div>

            <div className="flex items-end justify-center bg-[#F3F0FB] px-4 pb-5 pt-4 sm:min-h-[340px]">
              <Image
                src="/purple-student-studying.png"
                alt="Student studying on laptop and phone"
                width={400}
                height={511}
                className="h-auto w-[220px] object-contain object-bottom sm:w-[260px] lg:w-[300px]"
                sizes="300px"
                unoptimized
              />
            </div>
          </article>

          {/* For Colleges */}
          <article
            id="impact-colleges"
            className="grid overflow-hidden rounded-[24px] bg-mint shadow-[0_10px_30px_rgba(16,21,28,0.05)] sm:grid-cols-[1.15fr_0.85fr] sm:items-stretch"
          >
            <div className="flex flex-col p-6 sm:p-8 sm:pr-4">
              <div className="mb-6 flex items-center gap-3.5">
                <div className="grid size-12 shrink-0 place-items-center rounded-full bg-verdant text-white">
                  <Building2 className="size-5" strokeWidth={2.25} />
                </div>
                <div>
                  <h3 className="text-[18px] font-semibold text-ink sm:text-[20px]">
                    For Colleges
                  </h3>
                  <p className="mt-0.5 text-[14px] font-semibold text-deep sm:text-[15px]">
                    Run programs. See real impact.
                  </p>
                </div>
              </div>

              <ul className="flex flex-col">
                <ImpactFeature
                  icon={<TrendingUp className="size-[18px] text-deep" />}
                  iconClass="bg-[#D8EBE4]"
                  title="Track & Measure Outcomes"
                  body="Get insights on enrollment, completion, pass rates & knowledge improvement."
                  className="border-b border-verdant/12 pb-5"
                />
                <ImpactFeature
                  icon={<FileText className="size-[18px] text-deep" />}
                  iconClass="bg-[#D8EBE4]"
                  title="Reports That Matter"
                  body="Export reports and showcase impact for accreditation, NAAC, CSR & more."
                  className="pt-5"
                />
              </ul>
            </div>

            <div className="flex items-end justify-center px-4 pb-5 pt-2 sm:min-h-[280px] sm:px-4 sm:pb-6 sm:pt-6">
              <Image
                src="/new-college-asset.png"
                alt="University campus building"
                width={505}
                height={374}
                className="h-auto w-[240px] object-contain object-bottom sm:w-[280px] lg:w-[300px]"
                sizes="300px"
                unoptimized
              />
            </div>
          </article>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] font-medium text-body sm:gap-x-4">
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-verdant" strokeWidth={2.5} />
            Doctor-reviewed content
          </span>
          <span className="text-[#C5CAD1]" aria-hidden>
            •
          </span>
          <span>Completely private</span>
          <span className="text-[#C5CAD1]" aria-hidden>
            •
          </span>
          <span>Trusted by institutions</span>
        </div>
      </div>
    </section>
  );
}

function ImpactFeature({
  icon,
  iconClass,
  title,
  body,
  className,
}: {
  icon: React.ReactNode;
  iconClass: string;
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <li className={cn("flex gap-3.5", className)}>
      <div
        className={cn(
          "mt-0.5 grid size-10 shrink-0 place-items-center rounded-[12px]",
          iconClass,
        )}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[14.5px] font-semibold leading-snug text-ink sm:text-[15px]">
          {title}
        </p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-body sm:text-[13px]">
          {body}
        </p>
      </div>
    </li>
  );
}

function PilotCta() {
  return (
    <section className="bg-mint">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-[28px] text-ink sm:text-[34px]">
            Run the pilot this term.
          </h2>
          <p className="mt-2 max-w-md text-[15px] text-body">
            Invite your students with a CSV, watch completion climb, and export
            the report your committee needs.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" className="h-14 rounded-xl px-6" render={<Link href="/contact" />} nativeButton={false}>Book a 20-minute walkthrough</Button>
          <Button variant="outline" size="lg" className="h-14 rounded-xl bg-card px-6" render={<Link href="/college" />} nativeButton={false}>See a sample report</Button>
        </div>
      </div>
      <div className="hidden">
        <BrandLockup />
      </div>
    </section>
  );
}
