const highlights = [
  "Programme Completion",
  "Student Participation",
  "Knowledge Assessment",
  "Campus Insights",
  "Impact Reports",
] as const;

const metrics = [
  { label: "Programme completion", value: "78%", bar: "w-[78%]" },
  { label: "Student participation", value: "1,240", bar: "w-[64%]" },
  { label: "Knowledge assessment", value: "+22 pts", bar: "w-[52%]" },
] as const;

export function Impact() {
  return (
    <section id="impact" className="scroll-mt-20 bg-ink text-white">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[#8FCDB8]">
          Measurable impact
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Turn Awareness Into Measurable Impact.
        </h2>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/65">
          Know what&apos;s happening across your campus — without compromising
          student privacy.
        </p>

        <ul className="mt-8 flex flex-wrap gap-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-white/80"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="font-display text-lg font-bold">Campus insights</p>
            <span className="rounded-full bg-[#8FCDB8]/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#8FCDB8]">
              Privacy-first
            </span>
          </div>

          <dl className="mt-8 space-y-6">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[13px] text-white/55">{metric.label}</dt>
                  <dd className="font-display text-lg font-bold">{metric.value}</dd>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
                  <div className={`h-full rounded-full bg-[#8FCDB8] ${metric.bar}`} />
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-[12px] text-white/45">Impact reports</p>
              <p className="mt-1 text-[14px] font-semibold">Ready to export</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-[12px] text-white/45">Campus insights</p>
              <p className="mt-1 text-[14px] font-semibold">Aggregate only</p>
            </div>
          </div>
        </div>

        <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-white/65">
          <span className="font-semibold text-white">Privacy-first analytics.</span>{" "}
          Colleges see campus-level insights, not students&apos; private answers
          or personal health information.
        </p>
      </div>
    </section>
  );
}
