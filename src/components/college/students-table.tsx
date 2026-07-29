import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type StudentRow = {
  name: string;
  dept: string;
  modules: string;
  status: string;
  cert: string;
};

export function StudentsTable({
  students,
  compact = false,
}: {
  students: StudentRow[];
  compact?: boolean;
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
          {students.map((student) => (
            <TableRow key={student.name}>
              <TableCell className="px-4 py-3.5 text-[13.5px] font-medium text-ink">
                {student.name}
              </TableCell>
              <TableCell className="text-[13px] text-body">{student.dept}</TableCell>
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
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const completed = status === "Completed";
  const inProgress = status === "In progress";

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-[11.5px] font-medium",
        completed && "bg-mint text-deep",
        inProgress && "bg-apricot-soft text-apricot-fg",
        !completed && !inProgress && "bg-muted text-subtle",
      )}
    >
      {status}
    </span>
  );
}
