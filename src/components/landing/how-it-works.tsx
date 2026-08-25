import {
  Building2,
  ChartColumnIncreasing,
  ClipboardCheck,
  GraduationCap,
  Monitor,
  Pencil,
  Rocket,
  ShieldCheck,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";

const steps: {
  step: string;
  title: string;
  text: string;
  footer: LucideIcon;
  visual: LucideIcon;
}[] = [
  {
    step: "01",
    title: "College launches a programme",
    text: "Colleges onboard with AwareCampus and launch awareness programmes tailored for their students.",
    footer: Rocket,
    visual: Building2,
  },
  {
    step: "02",
    title: "Students learn & participate",
    text: "Students access engaging content, take part in activities, and build awareness at their own pace.",
    footer: Users,
    visual: Smartphone,
  },
  {
    step: "03",
    title: "Students complete assessments",
    text: "Interactive assessments help reinforce learning and track student understanding effectively.",
    footer: Pencil,
    visual: ClipboardCheck,
  },
  {
    step: "04",
    title: "College receives insights & impact reports",
    text: "Colleges get real-time insights and detailed reports to measure impact and drive meaningful change.",
    footer: ChartColumnIncreasing,
    visual: Monitor,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-[#f4f7f5]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-verdant">
            How it works
          </p>
          <div className="mt-3 flex items-center justify-center gap-3 text-verdant">
            <span className="h-px w-10 bg-verdant/40" aria-hidden />
            <ShieldCheck className="size-5" aria-hidden />
            <span className="h-px w-10 bg-verdant/40" aria-hidden />
          </div>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Four simple steps from launch to{" "}
            <span className="text-verdant">impact.</span>
          </h2>
        </div>

        {/* Mobile / tablet: vertical timeline */}
        <ol className="relative mt-12 space-y-0 lg:hidden">
          {steps.map((item, index) => {
            const Visual = item.visual;
            const isLast = index === steps.length - 1;
            return (
              <li key={item.step} className="relative flex gap-4 pb-10 last:pb-0">
                {!isLast ? (
                  <span
                    className="pointer-events-none absolute top-12 bottom-0 left-5 w-px border-l-2 border-dashed border-verdant/30"
                    aria-hidden
                  />
                ) : null}

                <div className="relative z-10 flex shrink-0 flex-col items-center">
                  <div className="grid size-10 place-items-center rounded-full bg-deep font-display text-[12px] font-bold text-white shadow-[0_4px_12px_rgba(18,72,59,0.25)]">
                    {item.step}
                  </div>
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex items-start gap-3">
                    <div className="relative mt-0.5 grid size-11 shrink-0 place-items-center rounded-full bg-[#dceee4]">
                      <Visual
                        className="size-5 text-verdant"
                        strokeWidth={1.7}
                        aria-hidden
                      />
                      {item.step === "02" ? (
                        <GraduationCap
                          className="absolute right-1.5 top-1.5 size-3 text-verdant"
                          aria-hidden
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[16px] font-bold leading-snug text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-body">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Desktop: 4-column cards */}
        <ol className="mt-14 hidden gap-6 lg:grid lg:grid-cols-4">
          {steps.map((item, index) => {
            const Visual = item.visual;
            const Footer = item.footer;
            return (
              <li key={item.step} className="flex flex-col items-center">
                <div className="relative mb-6 flex w-full justify-center">
                  {index < steps.length - 1 ? (
                    <span
                      className="pointer-events-none absolute top-1/2 left-[calc(50%+3.25rem)] h-px w-[calc(100%-1.5rem)] border-t-2 border-dashed border-verdant/35"
                      aria-hidden
                    />
                  ) : null}
                  <div className="relative grid size-[7.5rem] place-items-center rounded-full bg-[#dceee4]">
                    <Visual className="size-10 text-verdant" strokeWidth={1.6} />
                    {item.step === "02" ? (
                      <GraduationCap
                        className="absolute right-3 top-3 size-4 text-verdant"
                        aria-hidden
                      />
                    ) : null}
                    <span className="absolute -left-1 -top-1 grid size-9 place-items-center rounded-full bg-deep font-display text-[13px] font-bold text-white">
                      {item.step}
                    </span>
                  </div>
                </div>

                <div className="flex min-h-[13.5rem] w-full flex-col rounded-2xl bg-white p-5 text-center shadow-[0_10px_28px_rgba(16,24,40,0.06)]">
                  <h3 className="font-display text-[17px] font-bold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-body">
                    {item.text}
                  </p>
                  <div className="mt-4 flex justify-center">
                    <span className="grid size-9 place-items-center rounded-md border border-border text-verdant">
                      <Footer className="size-4" aria-hidden />
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
