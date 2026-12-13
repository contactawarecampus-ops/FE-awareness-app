export type Institution = {
  name: string;
  active: boolean;
  invitations: number | null;
  accepted: number | null;
  students: number | null;
  enrolled: number | null;
  certified: number | null;
};

export const stages = {
  all: "All institutions",
  pending: "Pending activation",
  empty: "Active without students",
  learning: "With enrolments",
  certified: "With certificates",
};

export function matches(row: Institution, stage: string) {
  switch (stage) {
    case "pending":
      return !row.active;
    case "empty":
      return row.active && row.students === 0;
    case "learning":
      return row.enrolled !== 0;
    case "certified":
      return row.certified !== 0;
    default:
      return true;
  }
}

export function filterInstitutions(
  rows: Institution[],
  stage: string,
  query: string,
) {
  const term = query.trim().toLowerCase();
  return rows.filter(
    (row) => matches(row, stage) && row.name.toLowerCase().includes(term),
  );
}

export function countLabel(value: number | null) {
  return value === null ? "<5" : value.toLocaleString("en-IN");
}
