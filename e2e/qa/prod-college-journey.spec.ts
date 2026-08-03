import { expect, test } from "@playwright/test";
import { createQaCollector } from "./qa-collector";

/**
 * College staff journey against production.
 *
 *   PLAYWRIGHT_BASE_URL=https://www.awarecampus.com \
 *   E2E_STAFF_EMAIL=... E2E_STAFF_PASSWORD=... \
 *   npx playwright test e2e/qa/prod-college-journey.spec.ts
 *
 * Falls back to dean@democollege.edu / Staff@123 when env unset.
 */

const STAFF_EMAIL =
  process.env.E2E_STAFF_EMAIL?.trim() || "dean@democollege.edu";
const STAFF_PASSWORD =
  process.env.E2E_STAFF_PASSWORD?.trim() || "Staff@123";

const CONSOLE_ROUTES = [
  { path: "/college", heading: /outcome dashboard|overview|college/i },
  { path: "/college/students", heading: /students/i },
  { path: "/college/analytics", heading: /analytics/i },
  { path: "/college/reports", heading: /awareness programmes|reports/i },
  { path: "/college/invitations", heading: /invitations/i },
] as const;

test.describe.configure({ mode: "serial", timeout: 8 * 60_000 });

test("prod E2E: college staff journey + console QA", async ({ page }) => {
  const qa = createQaCollector();
  qa.attachMonitors(page);

  const meta = {
    suite: "college",
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    startedAt: new Date().toISOString(),
    staffEmail: STAFF_EMAIL,
  };

  try {
    // Unauth gate
    await page.goto("/college");
    await expect(page).toHaveURL(/\/college\/login/, { timeout: 20_000 });
    qa.pass("College: unauthenticated console redirects to login");

    await page.goto("/college/login");
    await expect(
      page.getByRole("heading", { name: /college staff login/i }),
    ).toBeVisible();
    qa.pass("College: login page loads");

    // Bad password
    await page.getByLabel(/work email/i).fill(STAFF_EMAIL);
    await page.locator("#password").fill("DefinitelyWrongPassword!");
    await page.getByRole("button", { name: /sign in to dashboard/i }).click();
    await page.waitForTimeout(1500);
    if (page.url().includes("/college/login")) {
      qa.pass("College: invalid password stays on login");
    } else {
      qa.note(
        "major",
        "college-auth",
        "Invalid password unexpectedly left login",
        page.url(),
      );
    }

    // Real login
    await page.locator("#password").fill(STAFF_PASSWORD);
    await page.getByRole("button", { name: /sign in to dashboard/i }).click();

    try {
      await expect(page).not.toHaveURL(/\/college\/login/, { timeout: 25_000 });
      await expect(page).toHaveURL(/\/college(\/|$|\?)/);
      qa.pass("College: login succeeds → console");
    } catch {
      const body = await page.locator("body").innerText();
      qa.fail(
        "College: login failed",
        `Still on ${page.url()}. Body snippet: ${body.slice(0, 280)}. Set E2E_STAFF_EMAIL / E2E_STAFF_PASSWORD for prod (demo dean@democollege.edu often absent when SEED_ON_BOOT=false).`,
      );
      return;
    }

    // Session refresh
    await page.reload();
    await expect(page).not.toHaveURL(/\/college\/login/, { timeout: 20_000 });
    await expect(page).toHaveURL(/\/college(\/|$|\?)/);
    qa.pass("College: session persists after refresh");

    // Walk console routes
    for (const route of CONSOLE_ROUTES) {
      await page.goto(route.path);
      await expect(page).not.toHaveURL(/\/college\/login/, { timeout: 20_000 });
      expect(page.url()).toContain(route.path);
      await expect(page.getByRole("heading").first()).toBeVisible({
        timeout: 20_000,
      });
      const text = await page.locator("body").innerText();
      if (/couldn.?t load|unable to load|something went wrong/i.test(text)) {
        qa.note(
          "major",
          "college-ui",
          `Error copy on ${route.path}`,
          text.slice(0, 240),
        );
      } else {
        qa.pass(`College: ${route.path} loads`);
      }

      // Privacy promise visible in shell
      if (/cannot see answers|private|completion/i.test(text)) {
        qa.pass(`College: privacy messaging present on ${route.path}`);
      }
    }

    // Students table / empty state
    await page.goto("/college/students");
    const studentsBody = await page.locator("body").innerText();
    if (/student|email|department|completed|invited/i.test(studentsBody)) {
      qa.pass("College: students roster UI present");
    }

    // Invitations — upload control without uploading destructive data
    await page.goto("/college/invitations");
    const inviteBody = await page.locator("body").innerText();
    if (/csv|upload|invite/i.test(inviteBody)) {
      qa.pass("College: invitations upload surface present");
    }
    const fileInput = page.locator('input[type="file"]');
    if ((await fileInput.count()) > 0) {
      qa.pass("College: CSV file input present");
    } else {
      qa.note(
        "minor",
        "invitations",
        "No file input found",
        "Upload may use a custom picker",
      );
    }

    // Open redirect / next smuggling on college login while logged in
    await page.goto("/college/login?next=/learn");
    await expect(page).toHaveURL(/\/college(\/|$|\?)/, { timeout: 15_000 });
    qa.pass("College: authenticated staff bounced off login (not to /learn)");

    // Staff must not reach student portal with college cookie alone
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login/, { timeout: 20_000 });
    qa.pass("College: staff cookie cannot open student /dashboard");

    await page.goto("/learn");
    await expect(page).toHaveURL(/\/login/, { timeout: 20_000 });
    qa.pass("College: staff cookie cannot open /learn");

    // Back to college still works
    await page.goto("/college");
    await expect(page).toHaveURL(/\/college(\/|$|\?)/, { timeout: 20_000 });
    qa.pass("College: console still accessible after student-route denial");

    // Sign out
    const signOut = page.getByRole("button", { name: /sign out/i });
    if (await signOut.isVisible().catch(() => false)) {
      await signOut.click();
      await expect(page).toHaveURL(/\/college\/login/, { timeout: 20_000 });
      qa.pass("College: sign out → login");

      await page.goto("/college/students");
      await expect(page).toHaveURL(/\/college\/login/, { timeout: 20_000 });
      qa.pass("College: protected routes blocked after logout");
    } else {
      qa.note(
        "major",
        "college-auth",
        "Sign out control not found",
        page.url(),
      );
    }
  } catch (err) {
    qa.fail(
      "Unhandled college test exception",
      err instanceof Error ? err.message : String(err),
    );
    throw err;
  } finally {
    qa.writeReport("qa-college-report.json", meta);
  }
});
