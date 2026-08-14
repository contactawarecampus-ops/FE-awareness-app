const reviewers = [
  { initials: "PH", specialty: "Public Health" },
  { initials: "SR", specialty: "Sexual & Reproductive Health" },
  { initials: "AM", specialty: "Adolescent Medicine" },
  { initials: "MW", specialty: "Mental Wellbeing" },
] as const;

export function Doctors() {
  return (
    <section id="doctors" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-verdant">
          Doctor-backed education
        </p>
        <h2 className="mt-3 max-w-lg font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Built with Doctors. Backed by Knowledge.
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-body">
          Every programme on AwareCampus is designed and reviewed with qualified
          medical professionals, so students receive information that is
          responsible, reliable, and relevant.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviewers.map((person) => (
            <li
              key={person.specialty}
              className="flex flex-col items-center rounded-3xl border border-border bg-card px-5 py-8 text-center"
            >
              <span
                className="grid size-20 place-items-center rounded-full bg-mint font-display text-lg font-bold text-verdant"
                aria-hidden
              >
                {person.initials}
              </span>
              <span className="mt-5 font-display text-[15px] font-bold leading-snug text-ink">
                {person.specialty}
              </span>
              <span className="mt-1.5 text-[13px] leading-relaxed text-subtle">
                Medical Expert / Content Reviewer
              </span>
              <span className="mt-4 rounded-full bg-mint px-3 py-1 text-[11px] font-semibold tracking-wide text-deep">
                Doctor Reviewed
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
