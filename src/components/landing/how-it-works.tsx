const steps = [
  {
    step: "01",
    title: "College launches a programme",
  },
  {
    step: "02",
    title: "Students learn & participate",
  },
  {
    step: "03",
    title: "Students complete assessments",
  },
  {
    step: "04",
    title: "College receives insights & impact reports",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-verdant">
          How it works
        </p>
        <h2 className="mt-3 max-w-lg font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Four steps from launch to impact.
        </h2>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((item) => (
            <li key={item.step}>
              <span className="font-display text-sm font-bold text-verdant">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                {item.title}
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
