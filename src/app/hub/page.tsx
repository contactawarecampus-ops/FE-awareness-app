import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Lock } from "lucide-react";
import type { CoursesCatalogueResponse } from "@/lib/api/types";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";
import { cn } from "@/lib/utils";
import Image from "next/image";

/** Hard-coded course thumbnails for now. */
const COURSE_IMAGES: Record<string, string> = {
  "hiv-sexual-health": "/images/thumbnails/hiv-thumbnail.png",
  "mental-health-wellbeing": "/images/thumbnails/mental-health-thumbnail.png",
  "substance-abuse-awareness": "/images/thumbnails/substance-thumbnail.png",
  "anti-ragging-safe-campus": "/images/thumbnails/anti-ragging-thumbnail.png",
  "civic-sense-citizenship": "/images/thumbnails/civic-sense-thumbnail.png",
};

const COURSE_DESCRIPTIONS: Record<string, string> = {
  "hiv-sexual-health":
    "Understand the facts, build awareness, and make informed, respectful choices.",

  "mental-health-wellbeing":
    "Practical tools to manage stress, emotions, and everyday challenges.",

  "substance-abuse-awareness":
    "Learn about risks, prevention, and where to find support and resources.",

  "anti-ragging-safe-campus":
    "Know your rights, responsibilities, and how to help build a safe campus.",

  "civic-sense-citizenship":
    "Be an active, informed, and responsible citizen. Understand your rights, responsibilities, and role in building a better community.",
};

/** Fallbacks when catalogue rows still have null counts. */
const PLACEHOLDER_BY_SLUG: Record<
  string,
  { lessons: number; minutes: number }
> = {
  "anti-ragging-safe-campus": { lessons: 12, minutes: 40 },
  "civic-sense-citizenship": { lessons: 10, minutes: 35 },
};

function courseMeta(course: CoursesCatalogueResponse["courses"][number]) {
  const fallback = PLACEHOLDER_BY_SLUG[course.slug] ?? {
    lessons: 14,
    minutes: 45,
  };
  return {
    lessons: course.lessonCount ?? fallback.lessons,
    minutes: course.estimatedMinutes ?? fallback.minutes,
  };
}

export default async function AwarenessHubPage() {
  const token = await getSessionToken();
  if (!token) redirectToLogin("/hub");

  const result = await backendFetch<CoursesCatalogueResponse>(
    "/student/courses",
    { token: token! },
  );

  if (!result.ok) {
    if (result.status === 401) redirectToLogin("/hub");
    return (
      <div className="rounded-2xl border border-apricot/40 bg-apricot-soft p-6 text-apricot-fg">
        <h1 className="font-display text-[24px]">Couldn’t load programs</h1>
        <p className="mt-2 text-[15px]">{result.message}</p>
      </div>
    );
  }

  const courses = result.data.courses;

  return (
    <div className="flex flex-col gap-7">
      <header className="flex flex-col gap-1.5">
        <h1 className="font-display text-[28px] leading-tight tracking-tight text-ink sm:text-[34px]">
          Awareness Hub
        </h1>
        <p className="max-w-xl text-[14.5px] leading-relaxed text-subtle">
          Awareness programs available to you. Start an open course, or check
          back for programs that are still on the way.
        </p>
      </header>

      <ul className="flex flex-col gap-3">
        {courses.map((course) => {
          const available = course.action === "start_program";
          const collegeLocked = course.action === "locked";
          const href = available ? "/learn" : undefined;
          const meta = courseMeta(course);

          const imageSrc = COURSE_IMAGES[course.slug];
          const description = COURSE_DESCRIPTIONS[course.slug];

          const card = (
            <div
              className={cn(
                "flex flex-col gap-4 rounded-[18px] border border-border bg-card",
                "sm:flex-row sm:items-center sm:gap-5",
                "lg:p-4 lg:gap-6",
                !available && "opacity-80",
              )}
            >
              {/* Thumbnail */}
              {imageSrc ? (
                <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl sm:w-60 lg:w-60">
                  <Image
                    src={imageSrc}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 100vw, 248px"
                    className="object-cover"
                    priority={course === courses[0]}
                  />
                </div>
              ) : null}

              {/* Content */}
              <div className="flex min-w-0 flex-1 gap-4">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-2xl",
                    available ? "bg-mint text-verdant" : "bg-muted text-subtle",
                  )}
                >
                  {available ? (
                    <BookOpen className="size-5" />
                  ) : (
                    <Lock className="size-5" />
                  )}
                </span>

                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[17px] font-semibold leading-snug text-ink">
                      {course.title}
                    </h2>

                    <StatusPill
                      status={course.status}
                      action={course.action}
                      enrolled={course.enrolled}
                    />
                  </div>

                  {description ? (
                    <p className="max-w-150 text-[14px] leading-relaxed text-subtle">
                      {description}
                    </p>
                  ) : null}

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-subtle">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="size-3.5" />
                      {meta.lessons} lessons
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5" />~{meta.minutes} min
                    </span>
                  </div>

                  {collegeLocked ? (
                    <p className="text-[12.5px] text-subtle">
                      Locked by your college — you can’t start or continue right
                      now.
                    </p>
                  ) : null}
                </div>
              </div>

              {/* CTA */}
              <div className="shrink-0">
                {available ? (
                  <span className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-deep px-5 text-[14px] font-semibold text-white sm:w-auto">
                    {course.enrolled ? "Continue" : "Start program"}
                    <ArrowRight className="size-4" />
                  </span>
                ) : (
                  <span className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border bg-muted px-5 text-[13.5px] font-medium text-subtle sm:w-auto">
                    {collegeLocked ? "Locked" : "Coming soon"}
                  </span>
                )}
              </div>
            </div>
          );

          return (
            <li key={course.id}>
              {href ? (
                <Link
                  href={href}
                  className="block transition-transform hover:scale-[1.005]"
                >
                  {card}
                </Link>
              ) : (
                card
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function StatusPill({
  status,
  action,
  enrolled,
}: {
  status: CoursesCatalogueResponse["courses"][number]["status"];
  action: CoursesCatalogueResponse["courses"][number]["action"];
  enrolled: boolean;
}) {
  if (action === "locked") {
    return (
      <span className="rounded-full bg-apricot-soft px-2.5 py-1 text-[11px] font-semibold text-apricot-fg">
        Locked by college
      </span>
    );
  }
  if (status === "available") {
    return (
      <span className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-semibold text-deep">
        {enrolled ? "In progress" : "Available"}
      </span>
    );
  }
  if (status === "coming_soon") {
    return (
      <span className="rounded-full bg-apricot-soft px-2.5 py-1 text-[11px] font-semibold text-apricot-fg">
        Coming soon
      </span>
    );
  }
  return (
    <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-subtle">
      Locked
    </span>
  );
}
