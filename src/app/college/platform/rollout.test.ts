import { describe, expect, it } from "vitest";
import { countLabel, filterInstitutions } from "./rollout";

const pending = {
  name: "North",
  active: false,
  invitations: 0,
  accepted: 0,
  students: 0,
  enrolled: 0,
  certified: 0,
};
const empty = { ...pending, name: "West", active: true };
const small = {
  ...empty,
  name: "West Arts",
  students: 6,
  enrolled: null,
  certified: null,
};
const rows = [pending, empty, small];

describe("Institution rollout", () => {
  it.each([
    ["all", "", rows],
    ["pending", "", [pending]],
    ["empty", "", [empty]],
    ["learning", " WEST ", [small]],
    ["certified", "", [small]],
    ["pending", "west", []],
  ] as const)("filters %s by %s", (stage, query, expected) => {
    expect(filterInstitutions(rows, stage, query)).toEqual(expected);
  });
  it("distinguishes suppressed counts from zero", () => {
    expect([null, 0, 5].map(countLabel)).toEqual(["<5", "0", "5"]);
  });
});
