import { Search } from "lucide-react";
import { StudentsTable } from "@/components/college/students-table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { COLLEGE_STATS } from "@/lib/data";

const ALL_STUDENTS = [
  ...COLLEGE_STATS.students,
  {
    name: "Vikram Desai",
    dept: "B.E · 2",
    modules: "3 / 4",
    status: "In progress",
    cert: "—",
  },
  {
    name: "Priya Nair",
    dept: "B.Sc Nursing · 3",
    modules: "4 / 4",
    status: "Completed",
    cert: "AC-2026-000089",
  },
  {
    name: "Arjun Menon",
    dept: "B.Com · 2",
    modules: "1 / 4",
    status: "In progress",
    cert: "—",
  },
  {
    name: "Sneha Patil",
    dept: "B.A · 3",
    modules: "4 / 4",
    status: "Completed",
    cert: "AC-2026-000112",
  },
  {
    name: "Karthik Reddy",
    dept: "B.E · 1",
    modules: "0 / 4",
    status: "Invited, not started",
    cert: "—",
  },
  {
    name: "Divya Krishnan",
    dept: "B.Sc Nursing · 1",
    modules: "4 / 4",
    status: "Completed",
    cert: "AC-2026-000045",
  },
];

export default function CollegeStudentsPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">Students</h1>
        <p className="mt-1 text-[14px] text-body">
          {COLLEGE_STATS.invited.toLocaleString()} invited · filter by department or
          status
        </p>
      </header>

      <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-4 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
          <Input
            placeholder="Search by name or email…"
            className="h-9 pl-9"
            readOnly
          />
        </div>
        <Select defaultValue="all-dept">
          <SelectTrigger className="h-9 w-full sm:w-[180px]">
            <SelectValue placeholder="Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-dept">All departments</SelectItem>
            <SelectItem value="nursing">B.Sc Nursing</SelectItem>
            <SelectItem value="be">B.E</SelectItem>
            <SelectItem value="bcom">B.Com</SelectItem>
            <SelectItem value="ba">B.A</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all-status">
          <SelectTrigger className="h-9 w-full sm:w-[160px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-status">All statuses</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="in-progress">In progress</SelectItem>
            <SelectItem value="not-started">Not started</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all-year">
          <SelectTrigger className="h-9 w-full sm:w-[120px]">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-year">All years</SelectItem>
            <SelectItem value="1">Year 1</SelectItem>
            <SelectItem value="2">Year 2</SelectItem>
            <SelectItem value="3">Year 3</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between text-[13px] text-subtle">
        <span>Showing {ALL_STUDENTS.length} of 1,240 students</span>
        <span className="hidden sm:inline">
          Sorted by last activity · aggregate view only
        </span>
      </div>

      <StudentsTable students={ALL_STUDENTS} />
    </div>
  );
}
