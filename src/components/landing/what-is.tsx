const areas = [
  "Health",
  "Mental Wellbeing",
  "Safety",
  "Relationships",
  "Awareness",
  "Prevention",
] as const;

export function WhatIs() {
  return (
    <section id="about-awarecampus" className="scroll-mt-20">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-verdant">
          What is AwareCampus?
        </p>
        <h2 className="mt-3 max-w-lg font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          College is more than academics.
        </h2>
        <div className="mt-6 max-w-xl space-y-3 text-[15px] leading-relaxed text-body">
          <p>Students learn their degree. They play sports. They build careers.</p>
          <p>
            But they also need to understand their health, safety, wellbeing,
            relationships, rights, and the world around them.
          </p>
          <p className="font-medium text-ink">
            AwareCampus brings that missing layer of education to colleges.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {areas.map((area) => (
            <li
              key={area}
              className="rounded-2xl border border-border bg-card px-5 py-6"
            >
              <span className="font-display text-[15px] font-bold text-ink sm:text-base">
                {area}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
