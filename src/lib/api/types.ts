export type PublicStudent = {
  id: string;
  firstName: string;
  lastName: string;
  initials: string;
  email: string;
  department: string | null;
  year: string | null;
  language: "en" | "kn";
  privacyPolicyAccepted: boolean;
  privacyContractAccepted: boolean;
  onboardingCompleted: boolean;
  affiliation: "college" | "independent";
  college: {
    id: string;
    name: string;
    emailDomain: string;
    isIndependentPool: boolean;
  };
};

export type AuthSessionResponse = {
  student: PublicStudent;
};

export type PublicCollegeStaff = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  initials: string;
  college: {
    id: string;
    name: string;
    emailDomain: string;
    active: boolean;
  };
};

export type CollegeAuthSessionResponse = {
  staff: PublicCollegeStaff;
};

export type CollegeLookupResponse = {
  recognised: false;
  independentAllowed: true;
};

export type InviteUploadResponse = {
  summary: {
    invited: number;
    alreadyMember: number;
    linked: number;
    conflict: number;
    invalid: number;
    resent: number;
  };
  results: Array<{
    email: string;
    status:
      | "invited"
      | "already_member"
      | "linked"
      | "conflict"
      | "invalid"
      | "resent";
    message: string;
  }>;
};

export type InviteUploadJobStatus =
  | "queued"
  | "running"
  | "completed"
  | "failed";

export type InviteUploadJob = {
  id: string;
  status: InviteUploadJobStatus;
  total: number;
  processed: number;
  summary: InviteUploadResponse["summary"];
  problemResults: InviteUploadResponse["results"];
  problemCount: number;
  errorMessage: string | null;
  createdAt: string;
  startedAt: string | null;
  finishedAt: string | null;
};

export type InviteUploadJobResponse = {
  job: InviteUploadJob | null;
};

export type CollegeInviteStatus =
  | "pending"
  | "expired"
  | "accepted"
  | "linked";

export type CollegeInvitationsResponse = {
  invitations: Array<{
    id: string;
    email: string;
    department: string | null;
    year: string | null;
    expiresAt: string;
    usedAt: string | null;
    linkedStudentId: string | null;
    createdAt: string;
    status: CollegeInviteStatus;
  }>;
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
  applied: {
    status: "all" | "pending" | "expired" | "accepted";
  };
};

export type CollegeStudentStatus =
  | "not_started"
  | "in_progress"
  | "completed"
  | "certified";

export type CollegeStudentsResponse = {
  students: Array<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    department: string | null;
    year: string | null;
    modulesDone: number;
    modulesTotal: number;
    status: CollegeStudentStatus;
    certificateCode: string | null;
  }>;
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
  filters: {
    courses: Array<{ id: string; slug: string; title: string }>;
    departments: string[];
    years: string[];
    statuses: CollegeStudentStatus[];
  };
  applied: {
    course: string;
    courseTitle: string;
    search: string | null;
    department: string | null;
    year: string | null;
    status: CollegeStudentStatus | null;
  };
};

export type CollegeAnalyticsResponse = {
  course: {
    id: string;
    slug: string;
    title: string;
    estimatedMinutes?: number | null;
  };
  enrolled: number;
  summary: {
    enrolled: number;
    startedCount: number;
    startedPct: number;
    completedCount: number;
    completedPct: number;
    passedCount: number;
    passedPct: number;
  };
  funnel: Array<{
    label: string;
    value: number;
    warn: boolean;
  }>;
  byDepartment: Array<{
    name: string;
    enrolled: number;
    completed: number;
    pct: number;
    warn: boolean;
    certified?: number;
    certifiedPct?: number;
    avgScore?: number | null;
  }>;
  filters: {
    courses: Array<{ id: string; slug: string; title: string }>;
  };
};

export type CollegeDashboardResponse = {
  college: {
    id: string;
    name: string;
    emailDomain: string;
  };
  course: CollegeAnalyticsResponse["course"];
  invited: number;
  summary: CollegeAnalyticsResponse["summary"];
  funnel: CollegeAnalyticsResponse["funnel"];
  byDepartment: CollegeAnalyticsResponse["byDepartment"];
  studentsPreview: CollegeStudentsResponse["students"];
  filters: CollegeAnalyticsResponse["filters"];
};

export type CollegeProgrammeStatus = "available" | "coming_soon" | "locked";

export type CollegeReportsIndexResponse = {
  college: { id: string; name: string };
  programmes: Array<{
    id: string;
    slug: string;
    title: string;
    status: CollegeProgrammeStatus;
    reportReady: boolean;
  }>;
};

export type CollegeProgrammesSettingsResponse = {
  college: { id: string; name: string };
  programmes: Array<{
    id: string;
    slug: string;
    title: string;
    status: CollegeProgrammeStatus;
    visible: boolean;
    locked: boolean;
    configurable: boolean;
    enrolledStudentCount: number;
    estimatedMinutes: number | null;
    lessonCount: number | null;
  }>;
};

export type CollegeProgrammeSetting = CollegeProgrammesSettingsResponse["programmes"][number];

export type CollegeProgrammeReportResponse = {
  college: {
    id: string;
    name: string;
    emailDomain: string;
  };
  course: CollegeAnalyticsResponse["course"];
  /** Present when backend is updated; otherwise derived from enrolled. */
  invited?: number;
  summary: CollegeAnalyticsResponse["summary"];
  funnel: CollegeAnalyticsResponse["funnel"];
  byDepartment: CollegeAnalyticsResponse["byDepartment"];
  reportMetrics?: {
    certificatesIssued: number;
    departmentsParticipated: number;
    avgLearningHours: number | null;
    avgScore: number | null;
    assessmentAttempted: number;
    assessmentPassed: number;
    assessmentPassRate: number;
    largestDropOff: {
      fromLabel: string;
      toLabel: string;
      drop: number;
    } | null;
  };
  meta?: {
    reportId: string;
    generatedAt: string;
    academicYear: string;
    /** Omitted from PDF when empty — not invented client-side. */
    programme?: string;
    collegeName: string;
  };
};

export type CoursesCatalogueResponse = {
  courses: Array<{
    id: string;
    slug: string;
    title: string;
    status: "available" | "coming_soon" | "locked";
    lessonCount: number | null;
    estimatedMinutes: number | null;
    action: "start_program" | "coming_soon" | "locked";
    enrolled: boolean;
    isDefault: boolean;
  }>;
};

export type DashboardResponse = {
  student: {
    id: string;
    firstName: string;
    lastName: string;
    initials: string;
    email: string;
    department: string | null;
    year: string | null;
  };
  college: { id: string; name: string; emailDomain: string };
  course: {
    id: string;
    title: string;
    estimatedMinutes: number | null;
    passThresholdPercent: number;
    certificateOnPass: boolean;
  };
  resume: {
    moduleId: string;
    moduleNumber: number;
    lessonId: string;
    lessonNumber: number;
    lessonsTotal: number;
    title: string;
    progressPercent: number;
    minutesRemaining: number;
  } | null;
  modules: Array<{
    id: string;
    number: number;
    title: string;
    description: string;
    minutes: number;
    reviewState: "reviewed" | "pending";
    status: "locked" | "in_progress" | "complete";
    lessonsDone: number;
    lessonsTotal: number;
    quizScore: string | null;
    lessons: Array<{
      id: string;
      title: string;
      kind: string;
      minutes: number;
      status: string;
    }>;
  }>;
  assessment: {
    locked: boolean;
    unlocksAfter: string;
    passThresholdPercent: number;
    message: string;
    detail: string;
  };
  certificate?: {
    earned: boolean;
    code: string | null;
  };
  progress: {
    overallPercent: number;
    lessonsDone: number;
    lessonsTotal: number;
  };
};

export type LessonResponse = {
  lesson: {
    id: string;
    title: string;
    kind: string;
    minutes: number;
    status: string;
    progressPercent: number;
    minutesRemaining: number;
    body: string[];
    callout: { title: string; body: string } | null;
    tryIt: {
      prompt: string;
      options: Array<{
        id: string;
        label: string;
        correct?: boolean;
        feedback: string;
      }>;
    } | null;
  };
  module: {
    id: string;
    number: number;
    title: string;
    reviewState: string;
    lessonsTotal: number;
    lessonNumber: number;
    lessons: Array<{
      id: string;
      title: string;
      kind: string;
      minutes: number;
      status: string;
    }>;
  };
  nextLesson: { id: string; title: string; status: string } | null;
  quizAvailable: boolean;
};

export type CompleteLessonResponse = {
  lessonId: string;
  status: "done";
  moduleId: string;
  lessonsDone: number;
  lessonsTotal: number;
  moduleComplete: boolean;
  nextLesson: { id: string; title: string; status: string } | null;
  quizUnlocked: boolean;
};

export type QuizResponse = {
  module: { id: string; number: number; title: string };
  questionCount: number;
  previousScore: string | null;
  questions: Array<{
    id: string;
    prompt: string;
    options: Array<{ id: string; label: string }>;
  }>;
};

export type QuizSubmitResponse = {
  moduleId: string;
  score: string;
  correctCount: number;
  total: number;
  percent: number;
  results: Array<{
    questionId: string;
    correct: boolean;
    selectedOptionId: string;
    correctOptionId: string;
    notQuite: string | null;
  }>;
  nextModule: {
    id: string;
    number: number;
    title: string;
    firstLesson: { id: string; title: string } | null;
  } | null;
};

export type AssessmentResponse = {
  course: {
    id: string;
    title: string;
    passThresholdPercent: number;
  };
  questionCount: number;
  format: "true_false";
  modulesRequired: number;
  previousAttempt: {
    percent: number;
    passed: boolean;
    correctCount: number;
    total: number;
    submittedAt: string;
  } | null;
  certificateCode: string | null;
  questions: Array<{ id: string; statement: string }>;
};

export type AssessmentSubmitResponse = {
  correctCount: number;
  total: number;
  percent: number;
  passed: boolean;
  passThresholdPercent: number;
  results: Array<{
    questionId: string;
    correct: boolean;
    selected: boolean;
    correctIsTrue: boolean;
    feedback: string;
  }>;
  certificate: {
    code: string;
    issuedAt: string;
    scorePercent: number;
  } | null;
  retakeAllowed: true;
};
