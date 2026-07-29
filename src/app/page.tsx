import Link from "next/link";
import { ArrowRight, BarChart3, Check, Clock, Lock, Shield } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/layout/public-chrome";
import { BrandLockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { modules } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PublicHeader />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <ModulesSection />
        <PrivacySection />
        <Stakeholders />
        <PilotCta />
      </main>
      <PublicFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-6">
        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-privacy-soft px-3.5 py-2 text-[12.5px] font-medium text-privacy-fg">
          <Lock className="size-3.5" />
          Your college sees that you finished. Never what you asked.
        </div>
        <h1 className="font-display text-[40px] leading-[1.07] tracking-[-0.015em] text-ink sm:text-[52px] lg:text-[62px]">
          Everything you were
          <br className="hidden sm:block" /> never told, explained
          <br className="hidden sm:block" />{" "}
          <em className="text-verdant not-italic sm:italic">without judgement.</em>
        </h1>
        <p className="max-w-md text-[16px] leading-relaxed text-body sm:text-[17.5px]">
          A 50-minute course on HIV, sexual health, consent and stigma —
          medically reviewed, free through your college, and completely private.
          Finish it and you earn a verifiable certificate.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button size="lg" className="h-14 rounded-xl px-6 text-[15.5px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]" render={<Link href="/register" />} nativeButton={false}>
              Start with your college email
              <ArrowRight data-icon="inline-end" />
            </Button>
          <Button variant="outline" size="lg" className="h-14 rounded-xl bg-card px-6 text-[15.5px]" render={<Link href="/#colleges" />} nativeButton={false}>I&apos;m a college →</Button>
        </div>
        <div className="flex flex-wrap items-center gap-5 pt-1 sm:gap-6">
          <Stat value="50 min" label="Four modules, bite-sized" />
          <div className="hidden h-8 w-px bg-border sm:block" />
          <Stat value="0" label="Health questions asked of you" />
          <div className="hidden h-8 w-px bg-border sm:block" />
          <Stat value="EN · ಕನ್ನಡ" label="More languages coming" />
        </div>
      </div>

      <div className="relative mx-auto hidden h-[470px] w-full max-w-md place-items-center lg:grid">
        <div className="absolute size-[400px] rounded-full bg-[radial-gradient(circle_at_40%_35%,#E8F2EE,#F7F5F1_70%)]" />
        <div className="absolute size-[400px] rounded-full border border-verdant/20" />
        <div className="absolute size-[296px] rounded-full border border-verdant/15" />
        <div className="relative z-10 w-[268px] rounded-[26px] border border-border bg-card p-5 shadow-[0_22px_50px_rgba(16,21,28,0.13)]">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-subtle">
              MYTH OR FACT
            </span>
            <span className="font-mono text-[11px] font-medium text-verdant">
              2 / 5
            </span>
          </div>
          <p className="text-[17px] font-semibold leading-snug text-ink">
            “You can tell if someone has HIV by looking at them.”
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 rounded-xl border-[1.5px] border-verdant bg-mint px-4 py-3">
              <Check className="size-4 text-verdant" />
              <span className="text-sm font-semibold text-deep">Myth</span>
            </div>
            <div className="rounded-xl border border-border px-4 py-3 text-sm font-medium text-subtle">
              Fact
            </div>
          </div>
          <p className="mt-3 rounded-[11px] bg-canvas p-3 text-[12.5px] leading-relaxed text-body">
            Many people live with HIV for years without visible symptoms. Testing
            is the only way to know.
          </p>
        </div>
        <div className="absolute bottom-4 right-0 z-20 flex items-center gap-2 rounded-[14px] bg-ink px-4 py-2.5 shadow-[0_12px_30px_rgba(16,21,28,0.24)]">
          <Lock className="size-4 text-[#A79EE8]" />
          <span className="text-xs font-medium text-white">No name attached</span>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-display text-[26px] leading-none text-ink">{value}</span>
      <span className="text-xs text-[#8A939C]">{label}</span>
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
          <TrustItem icon={<Shield className="size-4 text-verdant" />} label="Clinically reviewed content" />
          <TrustItem icon={<Lock className="size-4 text-privacy" />} label="Data minimisation by design" />
          <TrustItem icon={<BarChart3 className="size-4 text-apricot" />} label="Aggregate-only analytics" />
          <TrustItem icon={<Clock className="size-4 text-body" />} label="Deploys in one week" />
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
            KnowWise never asks for HIV status, test results, sexual history or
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
            <span className="text-center">KnowWise</span>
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

function Stakeholders() {
  const cards = [
    {
      title: "The student",
      body: "“I can find out what I actually want to know without anyone watching.” Bite-sized lessons, ask anything anonymously, walk away with a certificate.",
      tone: "mint",
    },
    {
      title: "The clinician",
      body: "Every lesson carries a review state and a reviewer of record. Nothing diagnoses, nothing treats, and every screen points to real care.",
      tone: "privacy",
    },
    {
      title: "The dean",
      body: "A measurable outcome instead of a one-off seminar: enrolment, completion, pass rate and knowledge gain — as aggregates you can put in a report.",
      tone: "apricot",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <h2 className="mb-8 font-display text-[32px] text-ink sm:text-[38px]">
        Three people have to say yes.
      </h2>
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="flex flex-col gap-3.5 rounded-[18px] border border-border bg-card p-6"
          >
            <div
              className={`grid size-9 place-items-center rounded-[10px] ${
                card.tone === "mint"
                  ? "bg-mint text-verdant"
                  : card.tone === "privacy"
                    ? "bg-privacy-soft text-privacy-fg"
                    : "bg-apricot-soft text-apricot-fg"
              }`}
            >
              <Check className="size-4" />
            </div>
            <span className="text-base font-semibold text-ink">{card.title}</span>
            <p className="text-[13.5px] leading-relaxed text-subtle">{card.body}</p>
          </div>
        ))}
      </div>
    </section>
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
