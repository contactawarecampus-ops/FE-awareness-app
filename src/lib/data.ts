export type ReviewState = "reviewed" | "pending";

export type ModuleStatus = "complete" | "in_progress" | "locked";

export interface Lesson {
  id: string;
  title: string;
  kind: "read" | "read+scenario" | "myth-sort" | "scenario";
  minutes: number;
  status: "done" | "current" | "locked";
}

export interface CourseModule {
  id: string;
  number: number;
  title: string;
  description: string;
  minutes: number;
  reviewState: ReviewState;
  status: ModuleStatus;
  lessonsDone: number;
  lessonsTotal: number;
  quizScore?: string;
  lessons: Lesson[];
}

export const COURSE_TITLE = "Student Sexual Health & HIV Awareness";
export const COLLEGE_NAME = "Demo College of Karnataka";
export const STUDENT = {
  firstName: "Ananya",
  lastName: "Rao",
  initials: "AR",
  department: "B.Sc Nursing",
  year: "Year 2",
  email: "student@democollege.edu",
};

export const modules: CourseModule[] = [
  {
    id: "m1",
    number: 1,
    title: "Understanding HIV",
    description:
      "How it is and isn't transmitted, prevention, testing, treatment, and why stigma persists.",
    minutes: 12,
    reviewState: "reviewed",
    status: "complete",
    lessonsDone: 4,
    lessonsTotal: 4,
    quizScore: "5 / 5",
    lessons: [
      {
        id: "m1-l1",
        title: "How HIV is and isn't transmitted",
        kind: "read",
        minutes: 3,
        status: "done",
      },
      {
        id: "m1-l2",
        title: "Prevention and testing awareness",
        kind: "read+scenario",
        minutes: 4,
        status: "done",
      },
      {
        id: "m1-l3",
        title: "Treatment today, and what it means",
        kind: "read",
        minutes: 3,
        status: "done",
      },
      {
        id: "m1-l4",
        title: "Why stigma persists",
        kind: "myth-sort",
        minutes: 2,
        status: "done",
      },
    ],
  },
  {
    id: "m2",
    number: 2,
    title: "Sexual health & STIs",
    description:
      "Symptoms, why many infections are silent, prevention, and how to tell reliable sources apart.",
    minutes: 13,
    reviewState: "reviewed",
    status: "in_progress",
    lessonsDone: 2,
    lessonsTotal: 4,
    lessons: [
      {
        id: "m2-l1",
        title: "What STIs are, and how common they are",
        kind: "read",
        minutes: 3,
        status: "done",
      },
      {
        id: "m2-l2",
        title: "Prevention that actually works",
        kind: "read+scenario",
        minutes: 4,
        status: "done",
      },
      {
        id: "m2-l3",
        title: "Why many STIs have no symptoms at all",
        kind: "read",
        minutes: 4,
        status: "current",
      },
      {
        id: "m2-l4",
        title: "Telling reliable information from rumour",
        kind: "myth-sort",
        minutes: 3,
        status: "locked",
      },
    ],
  },
  {
    id: "m3",
    number: 3,
    title: "Consent & relationships",
    description:
      "Consent as voluntary, informed and ongoing — plus boundaries and respectful communication.",
    minutes: 12,
    reviewState: "reviewed",
    status: "locked",
    lessonsDone: 0,
    lessonsTotal: 4,
    lessons: [
      {
        id: "m3-l1",
        title: "Consent is voluntary, informed and ongoing",
        kind: "read",
        minutes: 3,
        status: "locked",
      },
      {
        id: "m3-l2",
        title: "Consent can be withdrawn at any point",
        kind: "scenario",
        minutes: 4,
        status: "locked",
      },
      {
        id: "m3-l3",
        title: "Boundaries and respectful communication",
        kind: "read+scenario",
        minutes: 3,
        status: "locked",
      },
      {
        id: "m3-l4",
        title: "When someone needs support",
        kind: "scenario",
        minutes: 2,
        status: "locked",
      },
    ],
  },
  {
    id: "m4",
    number: 4,
    title: "Myths, stigma & support",
    description:
      "Spotting misinformation, keeping a friend's confidence, and responding supportively.",
    minutes: 11,
    reviewState: "reviewed",
    status: "locked",
    lessonsDone: 0,
    lessonsTotal: 4,
    lessons: [
      {
        id: "m4-l1",
        title: "Common myths that still circulate",
        kind: "myth-sort",
        minutes: 3,
        status: "locked",
      },
      {
        id: "m4-l2",
        title: "Keeping a friend's confidence",
        kind: "scenario",
        minutes: 3,
        status: "locked",
      },
      {
        id: "m4-l3",
        title: "Responding without judgement",
        kind: "read",
        minutes: 3,
        status: "locked",
      },
      {
        id: "m4-l4",
        title: "Where to find real help",
        kind: "read",
        minutes: 2,
        status: "locked",
      },
    ],
  },
];

export const CURRENT_LESSON = {
  moduleId: "m2",
  moduleNumber: 2,
  lessonNumber: 3,
  lessonsTotal: 4,
  minutes: 4,
  reviewState: "reviewed" as ReviewState,
  title: "Why many STIs have no symptoms at all",
  body: [
    "Many sexually transmitted infections are asymptomatic — they cause no noticeable signs for long periods. Someone can feel completely well and still have an infection.",
    'This is why "I feel fine" is not the same as "I don\'t have anything", and why testing — not appearance or symptoms — is the only reliable way to know. Testing awareness, rather than fear, is the point of this lesson.',
  ],
  callout: "Absence of symptoms is not evidence of absence of infection.",
  tryIt: {
    prompt: 'A friend says: "I\'d know if I had something." What\'s most helpful to say?',
    options: [
      {
        id: "a",
        label:
          '"A lot of infections don\'t show anything — a test is the only way to be sure."',
        correct: true,
        feedback: "Yes — factual, and it points to something they can do.",
      },
      {
        id: "b",
        label: '"You\'d definitely have noticed by now."',
        correct: false,
        feedback:
          "Not quite — many infections are silent for a long time. A test is the only way to know.",
      },
    ],
  },
};

export const QUIZ_QUESTION = {
  module: "Module 2 quiz",
  index: 3,
  total: 5,
  prompt:
    "Which of these is the only reliable way to know if you have an STI?",
  options: [
    { id: "a", label: "Checking for visible symptoms", correct: false },
    {
      id: "b",
      label: "Asking your partner if they feel unwell",
      correct: false,
    },
    { id: "c", label: "Getting tested", correct: true },
    {
      id: "d",
      label: "Waiting to see if anything develops",
      correct: false,
    },
  ],
  notQuite:
    "Many STIs are asymptomatic, so neither partner may feel anything unusual. Testing is the only way to know for certain.",
};

export const RESOURCES = [
  {
    title: "ICTC / testing centres",
    detail: "Free, confidential HIV testing near your city",
  },
  {
    title: "NACO helpline",
    detail: "1097 · 24×7 information and counselling",
  },
  {
    title: "Campus counselling",
    detail: "Ask your college health centre for hours",
  },
  {
    title: "Medical disclaimer",
    detail: "AwareCampus educates; it does not diagnose or treat",
  },
];

export const ANSWERED_QUESTIONS = [
  {
    q: "Can you get HIV from sharing a water bottle?",
    a: "No. HIV is not transmitted by sharing food, utensils, toilets, hugging, or shaking hands.",
  },
  {
    q: "What if I said yes earlier and changed my mind?",
    a: "Consent is ongoing. An earlier yes does not carry forward, and you never owe a reason to stop.",
  },
  {
    q: "Where can I get tested without my family finding out?",
    a: "ICTC centres offer free, confidential testing. Results are not shared with family or your college.",
  },
];

export const COLLEGE_STATS = {
  invited: 1240,
  startedPct: 78,
  startedCount: 967,
  completedPct: 61,
  completedCount: 756,
  passedPct: 74,
  knowledgeGain: 31,
  baseline: 54,
  final: 85,
  funnel: [
    { label: "Registered", value: 967 },
    { label: "Module 1", value: 912 },
    { label: "Module 2", value: 844 },
    { label: "Module 3", value: 771, warn: true },
    { label: "Module 4", value: 756 },
    { label: "Certified", value: 701 },
  ],
  byDept: [
    { name: "B.Sc Nursing · 210", pct: 84 },
    { name: "B.Com · 388", pct: 64 },
    { name: "B.E · 420", pct: 51, warn: true },
    { name: "B.A · 222", pct: 68 },
  ],
  students: [
    {
      name: "Ananya Rao",
      dept: "B.Sc Nursing · 2",
      modules: "4 / 4",
      status: "Completed",
      cert: "AC-2026-000001",
    },
    {
      name: "Rahul Kulkarni",
      dept: "B.E · 3",
      modules: "2 / 4",
      status: "In progress",
      cert: "—",
    },
    {
      name: "Meera Iyer",
      dept: "B.Com · 1",
      modules: "4 / 4",
      status: "Completed",
      cert: "AC-2026-000014",
    },
    {
      name: "Fatima Sheikh",
      dept: "B.A · 2",
      modules: "0 / 4",
      status: "Invited, not started",
      cert: "—",
    },
  ],
};

export const PRIVACY_COLLECT = [
  {
    title: "Account information",
    detail:
      "Name, email, and college — to create your account and issue certificates.",
  },
  {
    title: "Learning information",
    detail:
      "Course progress, assessment scores, and certificate status — so you can resume and institutions can see aggregate completion.",
  },
  {
    title: "Optional profile information",
    detail:
      "Department, year of study, and preferred language — used only for aggregates and improving your experience.",
  },
];

export const PRIVACY_NEVER = [
  "HIV status",
  "Medical records",
  "Test results",
  "Sexual history",
  "Contact lists",
  "Photos",
  "Live location",
];
