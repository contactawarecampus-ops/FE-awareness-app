export const PRIVACY_ROWS = [
  {
    label: "That you completed the course",
    college: "Yes",
    aware: "Yes",
    collegeSees: true,
  },
  {
    label: "Your individual quiz answers",
    college: "No",
    aware: "Yes",
    collegeSees: false,
  },
  {
    label: "Questions you ask anonymously",
    college: "No",
    aware: "Text only",
    collegeSees: false,
  },
  {
    label: "HIV status, test results, history",
    college: "Never",
    aware: "Never asked",
    collegeSees: false,
  },
  {
    label: "A public ranking of students",
    college: "Never",
    aware: "Never built",
    collegeSees: false,
  },
] as const;
