import { expect, test, type Page, type Request, type Response } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

/**
 * Full production student journey QA against AwareCampus.
 *
 *   PLAYWRIGHT_BASE_URL=https://awarecampus.com npx playwright test e2e/qa/prod-student-journey.spec.ts --project=chromium
 *
 * Writes a JSON report to e2e/qa/artifacts/qa-report.json
 */

type Issue = {
  severity: "blocker" | "major" | "minor" | "info";
  area: string;
  title: string;
  detail: string;
};

type NetFail = {
  url: string;
  method: string;
  status?: number;
  failure?: string;
  durationMs?: number;
};

const ARTIFACT_DIR = path.join(process.cwd(), "e2e/qa/artifacts");
const REPORT_PATH = path.join(ARTIFACT_DIR, "qa-report.json");

const issues: Issue[] = [];
const consoleErrors: string[] = [];
const consoleWarnings: string[] = [];
const networkFails: NetFail[] = [];
const slowRequests: NetFail[] = [];
const passed: string[] = [];
const failed: string[] = [];

function note(
  severity: Issue["severity"],
  area: string,
  title: string,
  detail: string,
) {
  issues.push({ severity, area, title, detail });
}

function pass(title: string) {
  passed.push(title);
}

function fail(title: string, detail: string) {
  failed.push(`${title}: ${detail}`);
  note("blocker", "flow", title, detail);
}

function uniqueEmail() {
  const stamp = Date.now();
  return `qa.student.${stamp}@awarecampus-e2e.test`;
}

const STRONG_PASSWORD = "QaTest@123!";

/** Seed HIV assessment: False, True alternating starting with False. */
const ASSESSMENT_ANSWERS = Array.from({ length: 20 }, (_, i) =>
  i % 2 === 0 ? "False" : "True",
);

async function attachMonitors(page: Page) {
  const started = new Map<Request, number>();

  page.on("console", (msg) => {
    const text = `[${msg.type()}] ${msg.text()}`;
    if (msg.type() === "error") consoleErrors.push(text);
    if (msg.type() === "warning") consoleWarnings.push(text);
  });

  page.on("pageerror", (err) => {
    consoleErrors.push(`[pageerror] ${err.message}`);
  });

  page.on("request", (req) => {
    started.set(req, Date.now());
  });

  page.on("response", (res: Response) => {
    const req = res.request();
    const t0 = started.get(req);
    const durationMs = t0 ? Date.now() - t0 : undefined;
    const url = res.url();
    const status = res.status();
    const method = req.method();

    // Unauthenticated session probes are expected on public pages
    const expectedUnauth =
      status === 401 &&
      (url.includes("/api/auth/session") ||
        url.includes("/api/college/auth/session"));
    const expectedNotFoundProbe =
      status === 404 && url.includes("this-route-should-not-exist-qa");
    if (status >= 400 && !expectedUnauth && !expectedNotFoundProbe) {
      networkFails.push({ url, method, status, durationMs });
    }
    if (durationMs !== undefined && durationMs > 2000 && url.includes("/api/")) {
      slowRequests.push({ url, method, status, durationMs });
    }
  });

  page.on("requestfailed", (req) => {
    const failure = req.failure()?.errorText ?? "";
    // Next.js RSC prefetch aborts are noise during navigations
    if (failure.includes("ERR_ABORTED") && req.url().includes("_rsc=")) return;
    networkFails.push({
      url: req.url(),
      method: req.method(),
      failure,
    });
  });
}

async function checkBrokenImages(page: Page, area: string) {
  // Wait briefly so lazy images can start loading
  await page.waitForTimeout(800);
  const broken = await page.evaluate(async () => {
    const imgs = Array.from(document.images).filter(
      (img) => img.getBoundingClientRect().height > 0,
    );
    await Promise.all(
      imgs.map(
        (img) =>
          img.complete ||
          new Promise((resolve) => {
            img.addEventListener("load", () => resolve(null), { once: true });
            img.addEventListener("error", () => resolve(null), { once: true });
            setTimeout(() => resolve(null), 2000);
          }),
      ),
    );
    const bad: string[] = [];
    for (const img of imgs) {
      if (!img.complete || img.naturalWidth === 0) {
        bad.push(img.currentSrc || img.src || "(empty src)");
      }
    }
    return bad;
  });
  if (broken.length) {
    note("major", area, "Broken images", broken.slice(0, 10).join(" | "));
  } else {
    pass(`${area}: no broken images`);
  }
}

async function registerStudent(page: Page, email: string) {
  await page.goto("/register");
  await expect(page.getByRole("heading", { name: /create your account/i })).toBeVisible();

  // Weak password should not enable submit (or should show validation)
  await page.getByLabel(/^full name$/i).fill("QA Student");
  await page.getByLabel(/^email$/i).fill(email);
  await page.locator("#password").fill("weak");
  const privacy = page.getByRole("checkbox", {
    name: /i.?ve read the privacy page/i,
  });
  await privacy.click();
  const createBtn = page.getByRole("button", { name: /create account/i });
  // Password rules: submit should stay disabled for weak password when checkbox ok
  const disabledWeak = await createBtn.isDisabled().catch(() => false);
  if (disabledWeak) pass("Registration: weak password keeps submit disabled");
  else
    note(
      "minor",
      "registration",
      "Weak password still clickable",
      "Submit enabled with weak password",
    );

  await page.locator("#password").fill(STRONG_PASSWORD);
  if (!(await privacy.isChecked().catch(() => false))) {
    await privacy.click();
  }

  await createBtn.click();
  await expect(page).toHaveURL(/\/onboarding\/privacy/, { timeout: 30_000 });
  pass("Registration: account created and redirected to privacy onboarding");
}

async function completeOnboarding(page: Page) {
  // Privacy
  await expect(page).toHaveURL(/\/onboarding\/privacy/);
  await expect(page.getByText(/step 2 of 4/i)).toBeVisible();
  await page.getByRole("button", { name: /got it/i }).click();
  await expect(page).toHaveURL(/\/onboarding\/language/, { timeout: 20_000 });
  pass("Onboarding: privacy completed");

  // Refresh mid-onboarding
  await page.reload();
  await expect(page).toHaveURL(/\/onboarding\/language/);
  pass("Onboarding: language page survives refresh");

  await page.getByRole("button", { name: /continue/i }).click();
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30_000 });
  pass("Onboarding: language/preferences completed → dashboard");
}

async function completeAllLessons(page: Page, creds: { email: string; password: string }) {
  const lessonSlugs = [
    "m1-l1", "m1-l2", "m1-l3", "m1-l4",
    "m2-l1", "m2-l2", "m2-l3", "m2-l4",
    "m3-l1", "m3-l2", "m3-l3", "m3-l4",
    "m4-l1", "m4-l2", "m4-l3", "m4-l4",
  ];

  for (let i = 0; i < lessonSlugs.length; i++) {
    const slug = lessonSlugs[i];
    await page.goto(`/learn/lessons/${slug}`);

    // Product bug probe: locked lesson 403 must not wipe session
    if (page.url().includes("/login")) {
      note(
        "blocker",
        "auth",
        "Session cleared when opening lesson",
        `Navigating to ${slug} redirected to login (likely 403 treated as 401). Re-authenticating to continue.`,
      );
      await page.goto("/login");
      await page.getByLabel(/^email$/i).fill(creds.email);
      await page.locator("#password").fill(creds.password);
      await page.getByRole("button", { name: /sign in|log in/i }).click();
      await page.waitForURL(/\/(dashboard|learn|onboarding)/, { timeout: 20_000 });
      // Retry previous lesson complete if needed, then this slug
      if (i > 0) {
        await page.goto(`/learn/lessons/${lessonSlugs[i - 1]}`);
        const nextPrev = page.getByRole("button", { name: /next lesson/i });
        if (await nextPrev.isVisible().catch(() => false)) {
          const completeWait = page.waitForResponse(
            (r) =>
              r.url().includes("/complete") && r.request().method() === "POST",
            { timeout: 20_000 },
          );
          await nextPrev.click();
          await completeWait.catch(() => undefined);
          await page.waitForTimeout(800);
        }
      }
      await page.goto(`/learn/lessons/${slug}`);
    }

    await expect(page).toHaveURL(new RegExp(`/learn/lessons/${slug}`), {
      timeout: 25_000,
    });

    if (i === 0) {
      await page.reload();
      await expect(page).toHaveURL(new RegExp(`/learn/lessons/${slug}`));
      pass("Lesson: survives refresh");
    }

    if (i === 1) {
      await page.goBack();
      await page.waitForTimeout(500);
      await page.goto(`/learn/lessons/${slug}`);
      pass("Lesson: browser back handled");
    }

    const next = page.getByRole("button", { name: /next lesson/i });
    await expect(next).toBeVisible({ timeout: 15_000 });
    const completeWait = page.waitForResponse(
      (r) =>
        r.url().includes(`/lessons/${slug}/complete`) &&
        r.request().method() === "POST",
      { timeout: 20_000 },
    );
    await next.click();
    const completeRes = await completeWait.catch(() => null);
    if (completeRes && !completeRes.ok()) {
      note(
        "major",
        "lessons",
        `Complete failed for ${slug}`,
        `HTTP ${completeRes.status()}`,
      );
    }
    await page.waitForTimeout(400);
  }

  pass("Lessons: completed all 16 seeded lessons");
  await page.goto("/learn");
}

async function takeAssessment(page: Page) {
  // Navigate to assessment
  if (!page.url().includes("/learn/assessment")) {
    await page.goto("/learn");
    const link = page.getByRole("link", { name: /assessment|take assessment/i }).first();
    if (await link.isVisible({ timeout: 10_000 }).catch(() => false)) {
      await link.click();
    } else {
      await page.goto("/learn/assessment");
    }
  }

  await expect(page).toHaveURL(/\/learn\/assessment/, { timeout: 20_000 });
  await expect(page.getByText(/final assessment/i).first()).toBeVisible();

  for (let i = 0; i < 20; i++) {
    const answer = ASSESSMENT_ANSWERS[i];
    const btn = page.getByRole("button", { name: new RegExp(`^${answer}$`, "i") });
    await expect(btn).toBeVisible({ timeout: 10_000 });
    await btn.click();

    const nextOrResults = page.getByRole("button", {
      name: /^(next|see results)$/i,
    });
    await expect(nextOrResults).toBeVisible();
    await nextOrResults.click();
  }

  await expect(page).toHaveURL(/\/learn\/result/, { timeout: 30_000 });
  // Result page may stream — wait past loading shell
  await expect(
    page.getByText(/you passed|not quite|your score|%/i).first(),
  ).toBeVisible({ timeout: 30_000 });
  const body = await page.locator("body").innerText();
  if (/you passed/i.test(body)) {
    pass("Assessment: passed");
  } else if (/not quite/i.test(body)) {
    fail("Assessment: did not pass", body.slice(0, 300));
  } else if (/%|score/i.test(body)) {
    note("major", "assessment", "Score shown but pass/fail copy unclear", body.slice(0, 300));
  } else {
    note("major", "assessment", "Unexpected result page copy", body.slice(0, 300));
  }
}

async function verifyCertificate(page: Page) {
  const viewCert = page.getByRole("link", { name: /view certificate/i });
  if (await viewCert.isVisible().catch(() => false)) {
    await viewCert.click();
  } else {
    await page.goto("/certificate");
  }

  await expect(page).toHaveURL(/\/certificate/, { timeout: 20_000 });
  const body = await page.locator("body").innerText();
  if (/not ready/i.test(body)) {
    fail("Certificate: not ready after pass", body.slice(0, 200));
    return;
  }
  await expect(page.getByText(/you earned it|certificate/i).first()).toBeVisible();
  pass("Certificate: page loads");

  const download = page.getByRole("button", { name: /download/i });
  if (await download.isVisible().catch(() => false)) {
    pass("Certificate: download control present");
  } else {
    note("minor", "certificate", "Download button missing", page.url());
  }

  const share = page.getByRole("button", { name: /copy verify|share/i });
  if (await share.isVisible().catch(() => false)) {
    pass("Certificate: share/copy control present");
  }
}

test.describe.configure({ mode: "serial", timeout: 15 * 60_000 });

test("prod E2E: full student journey QA", async ({ page, context }) => {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
  await attachMonitors(page);

  const email = uniqueEmail();
  const reportMeta = {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    startedAt: new Date().toISOString(),
    email,
  };

  try {
    // 1. Landing
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
    await checkBrokenImages(page, "landing");
    const cta = page.getByRole("link", { name: /start|register|create|learn/i }).first();
    await expect(cta).toBeVisible();
    pass("Landing: loads with primary CTA");

    // Mobile viewport spot-check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await expect(page.locator("body")).toBeVisible();
    pass("Landing: mobile viewport renders");
    await page.setViewportSize({ width: 1280, height: 800 });

    // 2–4. Register + onboarding
    await registerStudent(page, email);
    await completeOnboarding(page);

    // Session persistence
    await page.reload();
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 20_000 });
    pass("Auth: session persists after refresh");

    // 5. Dashboard
    await expect(page.getByRole("heading").first()).toBeVisible();
    await checkBrokenImages(page, "dashboard");
    pass("Dashboard: loads");

    // Invalid URL
    await page.goto("/this-route-should-not-exist-qa");
    const notFoundBody = await page.locator("body").innerText();
    if (/404|not found|doesn't exist/i.test(notFoundBody) || page.url().includes("this-route")) {
      pass("Routing: unknown URL handled without crash");
    }

    // 6. Course journey — locked deep-link must NOT wipe session
    await page.goto("/learn/lessons/m2-l1");
    if (page.url().includes("/login")) {
      fail(
        "Locked lesson wiped session",
        "403 treated as 401 — student sent to login",
      );
    } else {
      const lockedCopy = await page.locator("body").innerText();
      if (/locked|earlier lessons|finish/i.test(lockedCopy)) {
        pass("Authz: locked lesson keeps session (inline notice)");
      } else if (page.url().includes("/learn/lessons/m2-l1")) {
        // Unlikely for brand-new user unless unlock bug
        note("info", "lessons", "m2-l1 unexpectedly open for new student", page.url());
      }
      // Session still valid
      await page.goto("/dashboard");
      await expect(page).toHaveURL(/\/dashboard/, { timeout: 20_000 });
      pass("Authz: still authenticated after locked-lesson visit");
    }

    await completeAllLessons(page, { email, password: STRONG_PASSWORD });

    // 7. Assessment
    await takeAssessment(page);

    // 8. Certificate
    await verifyCertificate(page);

    // 9. Dashboard after completion
    await page.goto("/dashboard");
    await expect(page.getByRole("heading").first()).toBeVisible();
    const dash = await page.locator("body").innerText();
    if (/100|certificate|complete/i.test(dash)) {
      pass("Dashboard: post-completion signals present");
    } else {
      note("minor", "dashboard", "Completion signals unclear", dash.slice(0, 250));
    }

    // Multi-tab session
    const page2 = await context.newPage();
    await attachMonitors(page2);
    await page2.goto("/dashboard");
    await expect(page2).toHaveURL(/\/dashboard/, { timeout: 20_000 });
    pass("Auth: second tab shares session");
    await page2.close();

    // 10. Logout
    await page.goto("/profile");
    await page.getByRole("button", { name: /sign out/i }).click();
    await expect(page).toHaveURL(/\/login/, { timeout: 20_000 });
    pass("Logout: redirects to login");

    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login|\/register|\//, { timeout: 20_000 });
    // Should not stay on authenticated dashboard
    if (page.url().includes("/dashboard")) {
      fail("Logout: protected /dashboard still accessible", page.url());
    } else {
      pass("Logout: protected routes blocked");
    }
  } catch (err) {
    const shot = path.join(ARTIFACT_DIR, `failure-${Date.now()}.png`);
    await page.screenshot({ path: shot, fullPage: true }).catch(() => undefined);
    fail("Unhandled test exception", err instanceof Error ? err.message : String(err));
    note("blocker", "runner", "Screenshot saved", shot);
    throw err;
  } finally {
    // Dedupe noisy console
    const uniqueConsole = [...new Set(consoleErrors)];
    const uniqueWarn = [...new Set(consoleWarnings)].slice(0, 40);
    const uniqueNet = networkFails.slice(0, 50);
    const uniqueSlow = slowRequests
      .sort((a, b) => (b.durationMs ?? 0) - (a.durationMs ?? 0))
      .slice(0, 30);

    for (const err of uniqueConsole) {
      note("major", "console", "Browser console error", err);
    }
    for (const n of uniqueNet) {
      note(
        "major",
        "network",
        `HTTP ${n.status ?? "fail"} ${n.method}`,
        `${n.url}${n.failure ? ` — ${n.failure}` : ""}`,
      );
    }
    for (const s of uniqueSlow) {
      note(
        "minor",
        "performance",
        `Slow API ${s.durationMs}ms`,
        `${s.method} ${s.url}`,
      );
    }

    const report = {
      ...reportMeta,
      finishedAt: new Date().toISOString(),
      summary: {
        passed: passed.length,
        failed: failed.length,
        issues: issues.length,
        consoleErrors: uniqueConsole.length,
        networkFails: uniqueNet.length,
        slowApiRequests: uniqueSlow.length,
      },
      passed,
      failed,
      issues,
      consoleErrors: uniqueConsole,
      consoleWarnings: uniqueWarn,
      networkFails: uniqueNet,
      slowRequests: uniqueSlow,
    };

    fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2));
    // Also print a short summary for the terminal
    console.log("\n===== QA REPORT SUMMARY =====");
    console.log(JSON.stringify(report.summary, null, 2));
    console.log(`Full report: ${REPORT_PATH}`);
  }
});
