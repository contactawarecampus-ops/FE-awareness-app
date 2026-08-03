/** Max invite rows per upload (matches backend INVITE_UPLOAD_MAX_ROWS). */
export const INVITE_UPLOAD_MAX_ROWS = 1000;

/** Max invite upload size (5 MB) — enough for ~1000 rows. */
export const INVITE_UPLOAD_MAX_BYTES = 5 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [".csv"] as const;
const ALLOWED_MIME_TYPES = new Set([
  "text/csv",
  "application/csv",
  "text/plain",
  "application/vnd.ms-excel",
  "application/octet-stream",
]);

export type InviteUploadRow = {
  email: string;
  department: string;
  year: string;
  /** Optional — from CSV fullName or name column */
  fullName?: string;
};

export type ParseInviteCsvResult =
  | { ok: true; rows: InviteUploadRow[]; duplicateCount: number }
  | { ok: false; error: string };

export function validateInviteUploadFile(file: File): string | null {
  const name = file.name.trim().toLowerCase();
  const hasCsvExt = ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));
  const mimeOk = !file.type || ALLOWED_MIME_TYPES.has(file.type);

  if (!hasCsvExt) {
    return "Only CSV files are allowed (.csv). In Excel: File → Save As → CSV.";
  }
  if (!mimeOk) {
    return "That file type is not allowed. Upload a .csv file.";
  }
  if (file.size <= 0) {
    return "That file is empty.";
  }
  if (file.size > INVITE_UPLOAD_MAX_BYTES) {
    return "File is too large (max 5 MB). Split the list into smaller CSVs.";
  }
  return null;
}

/** Split a CSV line honoring double-quoted fields. */
export function splitCsvLine(line: string): string[] {
  const cols: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (ch === "," && !inQuotes) {
      cols.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  cols.push(current.trim());
  return cols.map((c) => c.replace(/^"|"$/g, "").trim());
}

function nameColumnIndex(header: string[]): number {
  const fullNameIdx = header.indexOf("fullname");
  if (fullNameIdx >= 0) return fullNameIdx;
  return header.indexOf("name");
}

/**
 * Parse invite CSV. Requires: email, department, year.
 * Optional: fullName or name (student display name).
 * Dedupes by email (keeps first). Skips incomplete rows.
 */
export function parseInviteCsv(text: string): ParseInviteCsvResult {
  const cleaned = text.replace(/^\uFEFF/, "");
  const lines = cleaned
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) {
    return { ok: false, error: "CSV is empty." };
  }

  const header = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const emailIdx = header.indexOf("email");
  const deptIdx = header.indexOf("department");
  const yearIdx = header.indexOf("year");
  const nameIdx = nameColumnIndex(header);

  if (emailIdx < 0 || deptIdx < 0 || yearIdx < 0) {
    return {
      ok: false,
      error:
        "CSV must include columns: email, department, year (optional: fullName or name).",
    };
  }

  const rows: InviteUploadRow[] = [];
  const seen = new Set<string>();
  let incomplete = 0;
  let duplicateCount = 0;

  for (const line of lines.slice(1)) {
    const cols = splitCsvLine(line);
    const email = cols[emailIdx]?.toLowerCase();
    const department = cols[deptIdx];
    const year = cols[yearIdx];
    const fullName =
      nameIdx >= 0 ? cols[nameIdx]?.trim().slice(0, 120) : undefined;
    if (!email || !department || !year) {
      incomplete += 1;
      continue;
    }
    if (seen.has(email)) {
      duplicateCount += 1;
      continue;
    }
    seen.add(email);
    rows.push({
      email,
      department,
      year,
      ...(fullName && fullName.length >= 2 ? { fullName } : {}),
    });
  }

  if (rows.length === 0) {
    return {
      ok: false,
      error:
        incomplete > 0
          ? "Every row needs email, department, and year. Fix empty cells and try again."
          : "No student rows found under the header.",
    };
  }

  if (rows.length > INVITE_UPLOAD_MAX_ROWS) {
    return {
      ok: false,
      error: `Maximum ${INVITE_UPLOAD_MAX_ROWS} rows per upload. Split the file and upload again after this one finishes.`,
    };
  }

  return { ok: true, rows, duplicateCount };
}

export async function parseInviteUploadFile(
  file: File,
): Promise<ParseInviteCsvResult> {
  const text = await file.text();
  return parseInviteCsv(text);
}
