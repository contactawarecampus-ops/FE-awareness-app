import { describe, expect, it } from "vitest";
import {
  INVITE_UPLOAD_MAX_ROWS,
  parseInviteCsv,
  splitCsvLine,
  validateInviteUploadFile,
} from "./invite-upload-file";

function fakeFile(
  name: string,
  opts: { type?: string; size?: number } = {},
): File {
  const size = opts.size ?? 32;
  const blob = new Blob([new Uint8Array(size)], {
    type: opts.type ?? "text/csv",
  });
  return new File([blob], name, { type: opts.type ?? "text/csv" });
}

describe("validateInviteUploadFile", () => {
  it("accepts .csv files", () => {
    expect(validateInviteUploadFile(fakeFile("students.csv"))).toBeNull();
  });

  it("rejects Excel workbooks", () => {
    const err = validateInviteUploadFile(
      fakeFile("students.xlsx", {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
    );
    expect(err).toMatch(/Only CSV/i);
  });
});

describe("splitCsvLine", () => {
  it("handles quoted commas", () => {
    expect(splitCsvLine('a@x.com,"B.Sc Nursing, Clinical",2')).toEqual([
      "a@x.com",
      "B.Sc Nursing, Clinical",
      "2",
    ]);
  });
});

describe("parseInviteCsv", () => {
  it("requires all three columns", () => {
    const result = parseInviteCsv("email\na@x.com\n");
    expect(result.ok).toBe(false);
  });

  it("strips BOM and dedupes emails", () => {
    const result = parseInviteCsv(
      "\uFEFFemail,department,year\na@x.com,CS,2\na@x.com,Math,1\nb@y.com,Math,1\n",
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.rows).toHaveLength(2);
      expect(result.duplicateCount).toBe(1);
    }
  });

  it("parses optional fullName column", () => {
    const result = parseInviteCsv(
      "email,department,year,fullName\na@x.com,CS,2,Ada Lovelace\n",
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.rows[0]).toEqual({
        email: "a@x.com",
        department: "CS",
        year: "2",
        fullName: "Ada Lovelace",
      });
    }
  });

  it("accepts optional name column alias", () => {
    const result = parseInviteCsv(
      "email,department,year,name\nc@z.com,Nursing,1,Priya\n",
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.rows[0]?.fullName).toBe("Priya");
    }
  });

  it(`rejects more than ${INVITE_UPLOAD_MAX_ROWS} rows`, () => {
    const body = Array.from({ length: INVITE_UPLOAD_MAX_ROWS + 1 }, (_, i) =>
      `u${i}@x.com,CS,1`,
    ).join("\n");
    const result = parseInviteCsv(`email,department,year\n${body}`);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toMatch(/1000/);
    }
  });
});
