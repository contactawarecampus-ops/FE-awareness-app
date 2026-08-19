import Image from "next/image";
import {
  BarChart3,
  Brain,
  ChevronRight,
  GraduationCap,
  HandHeart,
  HeartPulse,
  ShieldCheck,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react";

const areas: {
  title: string;
  text: string;
  icon: LucideIcon;
  iconClass: string;
}[] = [
  {
    title: "Student Health",
    text: "Promote healthier choices and student wellbeing.",
    icon: HeartPulse,
    iconClass: "bg-[#e7f6ee] text-[#1b6b57]",
  },
  {
    title: "Mental Wellbeing",
    text: "Build resilience, confidence, and emotional wellbeing.",
    icon: Brain,
    iconClass: "bg-[#efedfb] text-[#7c6fd0]",
  },
  {
    title: "Campus Safety",
    text: "Build awareness around safety, rights, and risks.",
    icon: ShieldCheck,
    iconClass: "bg-[#e8f3fb] text-[#2f7ec8]",
  },
  {
    title: "Student Engagement",
    text: "Engage students beyond academics.",
    icon: Users,
    iconClass: "bg-[#fdf3e8] text-[#c2783a]",
  },
  {
    title: "Impact & Reports",
    text: "Track outcomes and generate reports for management & IQAC.",
    icon: BarChart3,
    iconClass: "bg-[#fdf6df] text-[#c9a227]",
  },
  {
    title: "Prevention & Awareness",
    text: "Identify risks early and promote prevention.",
    icon: HandHeart,
    iconClass: "bg-[#fdeef3] text-[#c45b7a]",
  },
];

export function WhatIs() {
  return (
    <section
      id="about-awarecampus"
      className="scroll-mt-20 bg-[#eef6f1]"
    >
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#dceee4] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-verdant">
              <GraduationCap className="size-3.5" aria-hidden />
              What is AwareCampus?
            </p>

            <h2 className="mt-5 max-w-lg font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              College is more than{" "}
              <span className="relative inline-block pb-2">
                academics.
                <svg
                  className="absolute inset-x-0 bottom-0 h-3 w-full text-verdant"
                  viewBox="0 0 180 12"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M2 8C38 14 92 2 178 7"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <div className="mt-6 max-w-xl space-y-3 text-[15px] leading-relaxed text-body sm:text-base">
              <p>
                Students learn their degree. They play sports. They build
                careers.
              </p>
              <p>
                But they also need to understand their health, safety,
                wellbeing, relationships, rights, and the world around them.
              </p>
            </div>

            <p className="mt-6 flex items-start gap-3 rounded-2xl bg-[#d7ecdf] px-4 py-3.5 text-[15px] font-semibold leading-snug text-deep sm:items-center">
              <Sprout className="mt-0.5 size-5 shrink-0 text-verdant sm:mt-0" aria-hidden />
              AwareCampus brings that missing layer of education to colleges.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="absolute left-[8%] top-[12%] h-[78%] w-[72%] rounded-[45%] bg-[#cfe6d8]"
              aria-hidden
            />
            <Image
              src="/images/landing/about-student.png"
              alt="College student with books and a backpack"
              width={1343}
              height={1171}
              className="relative z-10 mx-auto h-auto w-[92%] object-contain drop-shadow-[0_18px_30px_rgba(18,72,59,0.18)]"
              priority={false}
            />
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => {
            const Icon = area.icon;
            return (
              <li
                key={area.title}
                className="relative rounded-[22px] bg-white p-5 shadow-[0_10px_28px_rgba(16,24,40,0.06)]"
              >
                <div className="flex items-start gap-3.5 pr-6">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-full ${area.iconClass}`}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-[16px] font-bold text-ink">
                      {area.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-body">
                      {area.text}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="absolute bottom-4 right-4 size-4 text-[#7aa89a]"
                  aria-hidden
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
