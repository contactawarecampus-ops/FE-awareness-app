const ALLOWED_PAGE_SIZES = new Set(["10", "20", "50"]);
const ALLOWED_STATUSES = new Set([
  "not_started",
  "in_progress",
  "completed",
  "certified",
]);

/**
 * Sanitize browser query params before proxying to the Nest college students API.
 */
export function buildCollegeStudentsBackendQuery(
  incoming: URLSearchParams,
): string {
  const params = new URLSearchParams();

  const page = incoming.get("page");
  if (page && /^\d+$/.test(page) && Number(page) >= 1) {
    params.set("page", page);
  }

  const pageSize = incoming.get("pageSize");
  if (pageSize && ALLOWED_PAGE_SIZES.has(pageSize)) {
    params.set("pageSize", pageSize);
  }

  const search = incoming.get("search")?.trim();
  if (search) params.set("search", search.slice(0, 120));

  const department = incoming.get("department")?.trim();
  if (department) params.set("department", department.slice(0, 80));

  const year = incoming.get("year")?.trim();
  if (year) params.set("year", year.slice(0, 40));

  const status = incoming.get("status")?.trim();
  if (status && ALLOWED_STATUSES.has(status)) {
    params.set("status", status);
  }

  const course = incoming.get("course")?.trim();
  if (course) params.set("course", course.slice(0, 80));

  return params.toString();
}
