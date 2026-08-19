import { ImageIcon } from "lucide-react";
import Image from "next/image";

const reviewers = [
  { name: "Dr.Sudhay", specialty: "Public Health" },
  {
    name: "Dr.Nivin",
    specialty: "General Medicine",
    photo: "/images/doctors/drNivin-profile-image.png",
  },
  { name: "Dr.Rohit Richard", specialty: "Adolescent Medicine" },
  { name: "Dr.Karthik Shetty", specialty: "Mental Wellbeing" },
] as const;

export function Doctors() {
  return (
    <section id="doctors" className="scroll-mt-20 border-t border-border bg-white">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-verdant">
          Doctor-backed education
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
          Built with Doctors. Backed by Knowledge.
        </h2>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-body sm:text-base">
          Every programme on AwareCampus is designed and reviewed with qualified
          medical professionals, so students receive information that is
          responsible, reliable, and relevant.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviewers.map((person) => (
            <li
              key={person.specialty}
              className="overflow-hidden rounded-[26px] border border-border bg-white shadow-[0_12px_28px_rgba(16,24,40,0.06)]"
            >
              <div className="relative aspect-[1.08/1] overflow-hidden border-b border-dashed border-[#d7dfd7] bg-[#edf4ef]">
                {"photo" in person && person.photo ? (
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    className="object-cover object-center"
                    sizes="(min-width: 1024px) 230px, (min-width: 640px) 45vw, 90vw"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center px-4 text-center text-[#6e7f73]">
                    <ImageIcon className="size-6" strokeWidth={1.75} aria-hidden />
                    <p className="mt-3 text-[13px] font-medium leading-none">
                      Doctor photo
                    </p>
                    <p className="mt-1 text-[11px] leading-none text-[#809084]">
                      or browse files
                    </p>
                  </div>
                )}
              </div>

              <div className="px-4 pb-5 pt-4 sm:px-5">
                <p className="font-display text-lg font-bold leading-tight text-ink">
                  {person.name}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-verdant">
                  {person.specialty}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
