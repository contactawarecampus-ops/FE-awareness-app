import { BrandLockup } from "@/components/brand/logo";
import { HeroAuthCtas } from "@/components/layout/hero-auth-ctas";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-5xl gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <p className="animate-fade-up text-sm font-bold uppercase tracking-[0.08em] text-verdant">
            Aware Campus
          </p>
          <h1 className="animate-fade-up delay-1 mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-[3.5rem]">
            Beyond the Classroom.
          </h1>
          <p className="animate-fade-up delay-1 mt-3 font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
            Building healthier, safer, more aware campuses.
          </p>
          <p className="animate-fade-up delay-2 mt-5 max-w-md text-base leading-[1.6] text-body sm:text-[16px]">
            A student wellbeing platform helping colleges educate, protect, and
            empower students beyond academics.
          </p>
          <div className="animate-fade-up delay-3 mt-8">
            <HeroAuthCtas />
          </div>
        </div>

        <div className="animate-fade-in delay-2 flex flex-col items-center justify-center rounded-3xl border border-border bg-mint px-6 py-14 sm:py-16">
          <BrandLockup size="lg" href={false} />
          <p className="mt-8 font-display text-lg font-bold text-ink sm:text-xl">
            Beyond the Classroom.
          </p>
          <p className="mt-1 text-[13px] text-subtle">
            The layer of education beyond the degree
          </p>
        </div>
      </div>
    </section>
  );
}
