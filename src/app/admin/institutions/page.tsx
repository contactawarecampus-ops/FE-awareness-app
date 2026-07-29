import { Building2, Users } from "lucide-react";
import { ProgressBar } from "@/components/brand/badges";

const INSTITUTIONS = [
  {
    name: "Demo College of Karnataka",
    city: "Bengaluru",
    students: 1240,
    completion: 61,
    status: "Active pilot",
    active: true,
  },
  {
    name: "National Institute of Nursing",
    city: "Mysuru",
    students: 890,
    completion: 72,
    status: "Active pilot",
    active: true,
  },
  {
    name: "Coastal Engineering College",
    city: "Mangaluru",
    students: 2100,
    completion: 48,
    status: "Onboarding",
    active: true,
  },
  {
    name: "State Arts & Science University",
    city: "Hubballi",
    students: 3200,
    completion: 0,
    status: "Contract signed",
    active: false,
  },
  {
    name: "Rural Health Sciences College",
    city: "Belagavi",
    students: 560,
    completion: 55,
    status: "Active pilot",
    active: true,
  },
  {
    name: "Metro Commerce Institute",
    city: "Bengaluru",
    students: 1800,
    completion: 0,
    status: "Demo scheduled",
    active: false,
  },
  {
    name: "Women's Polytechnic",
    city: "Davanagere",
    students: 420,
    completion: 68,
    status: "Active pilot",
    active: true,
  },
];

export default function AdminInstitutionsPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Institutions
        </h1>
        <p className="mt-1 text-[14px] text-body">
          {INSTITUTIONS.length} colleges on the platform · 4 active pilots
        </p>
      </header>

      <div className="flex flex-col gap-3">
        {INSTITUTIONS.map((inst) => (
          <article
            key={inst.name}
            className="rounded-[14px] border border-border bg-card p-4 sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
              <div className="flex gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-mint text-verdant">
                  <Building2 className="size-4" />
                </div>
                <div>
                  <h2 className="text-[15px] font-semibold text-ink">{inst.name}</h2>
                  <p className="text-[12.5px] text-subtle">{inst.city}</p>
                </div>
              </div>
              <span
                className={
                  inst.active
                    ? "rounded-full bg-mint px-2.5 py-1 text-[11px] font-medium text-deep"
                    : "rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-subtle"
                }
              >
                {inst.status}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[13px] text-body">
              <span className="flex items-center gap-1.5">
                <Users className="size-3.5 text-subtle" />
                {inst.students.toLocaleString()} invited
              </span>
              {inst.completion > 0 && (
                <div className="flex min-w-[140px] flex-1 items-center gap-2">
                  <ProgressBar value={inst.completion} className="flex-1 max-w-[120px]" />
                  <span className="font-mono text-[12px] text-subtle">
                    {inst.completion}%
                  </span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
