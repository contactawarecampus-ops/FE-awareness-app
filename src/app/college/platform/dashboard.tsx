"use client";

import { useState } from "react";
import {
  filterInstitutions,
  countLabel,
  matches,
  stages,
  type Institution,
} from "./rollout";

const metrics = {
  invitations: "Invitations",
  accepted: "Used invites",
  students: "Students",
  enrolled: "Enrolled",
  certified: "Certified",
} as const;

export function Dashboard({ institutions }: { institutions: Institution[] }) {
  const [stage, setStage] = useState("all");
  const [query, setQuery] = useState("");
  const visible = filterInstitutions(institutions, stage, query);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {Object.entries(stages).map(([key, label]) => {
          const total = institutions.filter((row) => matches(row, key)).length;
          return (
            <button
              key={key}
              aria-pressed={stage === key}
              onClick={() => setStage(key)}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 text-left text-sm text-ink transition hover:border-verdant aria-pressed:bg-verdant aria-pressed:text-white"
            >
              {label}
              <span className="text-3xl font-semibold tabular-nums">
                {countLabel(total)}
              </span>
              <span className="h-1 w-full rounded-full bg-current/15">
                <span
                  className="block h-full rounded-full bg-current"
                  style={{
                    width: institutions.length
                      ? (total / institutions.length) * 100 + "%"
                      : "0%",
                  }}
                />
              </span>
            </button>
          );
        })}
      </div>
      <section className="rounded-2xl border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <h2 className="font-semibold text-ink">Institution rollout</h2>
            <p aria-live="polite" className="text-sm text-subtle">
              {visible.length} of {institutions.length} institutions
            </p>
          </div>
          <input
            type="search"
            aria-label="Search institutions"
            placeholder="Search institutions"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-lg border border-input px-3 py-2 text-sm sm:w-64"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-right text-sm tabular-nums">
            <thead className="bg-canvas text-subtle">
              <tr>
                {["Institution", "Status", ...Object.values(metrics)].map(
                  (label) => (
                    <th
                      key={label}
                      scope="col"
                      className="px-4 py-3 font-medium first:text-left"
                    >
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr
                  key={row.name}
                  className="border-b border-border hover:bg-canvas"
                >
                  <th
                    scope="row"
                    className="px-4 py-4 text-left font-medium text-ink"
                  >
                    {row.name}
                  </th>
                  <td className="px-4">
                    <span
                      className={
                        row.active ? "text-verdant" : "text-apricot-fg"
                      }
                    >
                      {row.active ? "Active" : "Pending"}
                    </span>
                  </td>
                  {(Object.keys(metrics) as (keyof typeof metrics)[]).map(
                    (key) => (
                      <td key={key} className="px-4">
                        {countLabel(row[key])}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!visible.length && (
          <p className="p-6 text-center">
            {institutions.length
              ? "No institutions match these filters."
              : "No partner institutions registered yet."}
          </p>
        )}
        <p className="p-5 text-xs leading-relaxed text-subtle">
          Invitations count records. Enrolled and certified count distinct
          students across all courses at their current institution. Counts from
          1 to 4 appear as &lt;5.
        </p>
      </section>
    </>
  );
}
