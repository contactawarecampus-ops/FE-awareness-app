import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CollegeStudentStatus } from "@/lib/api/types";
import { cn } from "@/lib/utils";

export type StudentRow = {
  id: string;
  name: string;
  email: string;
  dept: string;
  modules: string;
  status: CollegeStudentStatus | string;
  cert: string;
};

const STATUS_LABEL: Record<string, string> = {
  not_started: "Not started",
  in_progress: "In progress",
  completed: "Completed",
  certified: "Certified",
};

export function StudentsTable({
  students,
  compact = false,
  loading = false,
}: {
  students: StudentRow[];
  compact?: boolean;
  loading?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="px-4 text-[11px] font-medium uppercase tracking-wider text-subtle">
              Student
            </TableHead>
            <TableHead className="text-[11px] font-medium uppercase tracking-wider text-subtle">
              Department
            </TableHead>
            <TableHead className="text-[11px] font-medium uppercase tracking-wider text-subtle">
              Modules
            </TableHead>
            <TableHead className="text-[11px] font-medium uppercase tracking-wider text-subtle">
              Status
            </TableHead>
            {!compact && (
              <TableHead className="px-4 text-[11px] font-medium uppercase tracking-wider text-subtle">
                Certificate
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell
                colSpan={compact ? 4 : 5}
                className="px-4 py-14 text-center"
              >
                <span className="inline-flex items-center gap-2.5 text-[13.5px] text-subtle">
                  <span
                    className="size-4 animate-spin rounded-full border-2 border-subtle/25 border-t-deep"
                    aria-hidden
                  />
                  Loading students…
                </span>
              </TableCell>
            </TableRow>
          ) : students.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={compact ? 4 : 5}
                className="px-4 py-10 text-center text-[13.5px] text-subtle"
              >
                No students match these filters.
              </TableCell>
            </TableRow>
          ) : (
            students.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="px-4 py-3.5">
                  <span
                    className="group relative inline-flex flex-col"
                    title={student.email || undefined}
                  >
                    <span className="text-[13.5px] font-medium text-ink">
                      {student.name}
                    </span>
                    {student.email ? (
                      <span className="pointer-events-none absolute top-full left-0 z-10 mt-1 hidden max-w-[240px] rounded-md border border-border bg-card px-2 py-1 text-[11.5px] text-subtle shadow-sm group-hover:block">
                        {student.email}
                      </span>
                    ) : null}
                  </span>
                </TableCell>
                <TableCell className="text-[13px] text-body">
                  {student.dept}
                </TableCell>
                <TableCell className="font-mono text-[12.5px] text-subtle">
                  {student.modules}
                </TableCell>
                <TableCell>
                  <StatusBadge status={student.status} />
                </TableCell>
                {!compact && (
                  <TableCell className="px-4 font-mono text-[12px] text-subtle">
                    {student.cert}
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const label = STATUS_LABEL[status] ?? status;
  const certified = status === "certified" || status === "Completed";
  const completed = status === "completed";
  const inProgress = status === "in_progress" || status === "In progress";

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-[11.5px] font-medium",
        certified && "bg-mint text-deep",
        completed && "bg-mint/60 text-deep",
        inProgress && "bg-apricot-soft text-apricot-fg",
        !certified && !completed && !inProgress && "bg-muted text-subtle",
      )}
    >
      {label}
    </span>
  );
}
