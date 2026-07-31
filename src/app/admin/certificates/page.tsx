import { Award, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const RECENT_CERTS = [
  {
    id: "AC-2026-000001",
    student: "Ananya Rao",
    college: "Demo College of Karnataka",
    issued: "11 Mar 2026",
  },
  {
    id: "AC-2026-000014",
    student: "Meera Iyer",
    college: "Demo College of Karnataka",
    issued: "10 Mar 2026",
  },
  {
    id: "AC-2026-000089",
    student: "Priya Nair",
    college: "National Institute of Nursing",
    issued: "9 Mar 2026",
  },
  {
    id: "AC-2026-000112",
    student: "Sneha Patil",
    college: "Demo College of Karnataka",
    issued: "8 Mar 2026",
  },
  {
    id: "AC-2026-000045",
    student: "Divya Krishnan",
    college: "Rural Health Sciences College",
    issued: "7 Mar 2026",
  },
];

export default function AdminCertificatesPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
            Certificates
          </h1>
          <p className="mt-1 text-[14px] text-body">
            Verifiable completion credentials issued to students
          </p>
        </div>
        <Button variant="outline" className="h-9 rounded-[10px] bg-card px-4">
          <Download data-icon="inline-start" />
          Export registry
        </Button>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total issued" value="1,904" />
        <StatCard label="This month" value="701" highlight />
        <StatCard label="Verification rate" value="94%" />
      </div>

      <section className="overflow-hidden rounded-[14px] border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-3">
          <span className="text-[13px] font-semibold text-ink">Recent issuances</span>
          <span className="text-[12px] text-subtle">Showing 5 of 1,904</span>
        </div>
        {RECENT_CERTS.map((cert) => (
          <div
            key={cert.id}
            className="flex flex-col gap-2 border-b border-border px-4 py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-[9px] bg-mint text-verdant">
                <Award className="size-4" />
              </div>
              <div>
                <p className="font-mono text-[12.5px] font-medium text-ink">
                  {cert.id}
                </p>
                <p className="text-[13px] text-body">{cert.student}</p>
                <p className="text-[11.5px] text-subtle">{cert.college}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 pl-12 sm:pl-0">
              <span className="text-[12px] text-subtle">{cert.issued}</span>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-verdant hover:underline"
              >
                Verify
                <ExternalLink className="size-3" />
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={
        highlight
          ? "rounded-[14px] bg-deep p-5 text-white"
          : "rounded-[14px] border border-border bg-card p-5"
      }
    >
      <span
        className={
          highlight
            ? "text-[11px] font-medium uppercase tracking-wider text-[#8FCDB8]"
            : "text-[11px] font-medium uppercase tracking-wider text-subtle"
        }
      >
        {label}
      </span>
      <p
        className={
          highlight
            ? "mt-1 font-display text-[28px] text-white"
            : "mt-1 font-display text-[28px] text-ink"
        }
      >
        {value}
      </p>
    </div>
  );
}
