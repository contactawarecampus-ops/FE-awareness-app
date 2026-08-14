const items = [
  {
    q: "What is AwareCampus?",
    a: "AwareCampus is a student wellbeing and awareness platform designed to help colleges educate students on important areas beyond academics.",
  },
  {
    q: "Who is AwareCampus for?",
    a: "For colleges, universities, and their students.",
  },
  {
    q: "Are the programmes medically reviewed?",
    a: "Yes. Our educational programmes are developed and reviewed with qualified medical professionals.",
  },
  {
    q: "Is student data private?",
    a: "Yes. Privacy is built into the platform, with colleges receiving meaningful insights without exposing students' sensitive individual information.",
  },
] as const;

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-verdant">
          FAQ
        </p>
        <h2 className="mt-3 max-w-lg font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          A few things, plainly.
        </h2>

        <dl className="mt-12 divide-y divide-border border-y border-border">
          {items.map((item) => (
            <div key={item.q} className="grid gap-3 py-8 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-12">
              <dt className="font-display text-lg font-bold text-ink">{item.q}</dt>
              <dd className="text-[15px] leading-relaxed text-body">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
