const students = [
  "Learn practical life & health knowledge",
  "Understand risks before they become problems",
  "Access reliable, expert-reviewed information",
  "Learn privately and without judgement",
  "Build awareness beyond academics",
] as const;

const colleges = [
  "Run structured awareness programmes",
  "Monitor participation & completion",
  "Identify awareness gaps",
  "Generate measurable impact reports",
  "Build a safer, healthier campus culture",
] as const;

export function AudienceSplit() {
  return (
    <section id="colleges" className="scroll-mt-20">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-verdant">
          Students + Colleges
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Better for Students. Better for Colleges.
        </h2>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-16">
          <AudienceColumn id="students" title="For Students" items={students} />
          <AudienceColumn title="For Colleges" items={colleges} />
        </div>
      </div>
    </section>
  );
}

function AudienceColumn({
  id,
  title,
  items,
}: {
  id?: string;
  title: string;
  items: readonly string[];
}) {
  return (
    <div id={id} className={id ? "scroll-mt-20" : undefined}>
      <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-body">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-verdant" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
