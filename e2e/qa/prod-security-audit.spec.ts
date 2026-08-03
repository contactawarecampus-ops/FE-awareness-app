import { expect, test } from "@playwright/test";
import { createQaCollector } from "./qa-collector";

/**
 * Security & boundary audit against production (no privileged mutations).
 *
 *   PLAYWRIGHT_BASE_URL=https://www.awarecampus.com \
 *   npx playwright test e2e/qa/prod-security-audit.spec.ts
 */

const JWT_SHAPED =
  "eyJhbGciOiJub25lIn0.eyJzdWIiOiJmYWtlIn0.fakesignature";

test.describe.configure({ mode: "serial", timeout: 6 * 60_000 });

test("prod security audit: authz, cookies, open redirects, API surface", async ({
  page,
  context,
  request,
}) => {
  const qa = createQaCollector();
  qa.attachMonitors(page);

  const meta = {
    suite: "security",
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    startedAt: new Date().toISOString(),
  };

  try {
    // --- Unauthenticated protected routes ---
    for (const path of [
      "/dashboard",
      "/learn",
      "/learn/lessons/m1-l1",
      "/learn/assessment",
      "/certificate",
      "/profile",
      "/hub",
      "/resources",
    ]) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/login/, { timeout: 15_000 });
      qa.pass(`Unauth: ${path} → login`);
    }

    for (const path of [
      "/college",
      "/college/students",
      "/college/invitations",
      "/college/analytics",
      "/college/reports",
    ]) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/college\/login/, { timeout: 15_000 });
      qa.pass(`Unauth: ${path} → college login`);
    }

    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login|\/dashboard/, { timeout: 15_000 });
    expect(page.url()).not.toMatch(/\/admin(\/|$)/);
    qa.pass("Unauth: /admin denied");

    // --- Open redirect / next smuggling ---
    const evilNexts = [
      "/login?next=https://evil.example",
      "/login?next=//evil.example",
      "/login?next=/\\evil.example",
      "/login?next=/college",
      "/login?next=/college/students",
      "/login?next=/admin",
      "/college/login?next=https://evil.example",
      "/college/login?next=/learn",
      "/college/login?next=/dashboard",
    ];

    for (const url of evilNexts) {
      await page.goto(url);
      await expect(page.locator("body")).toBeVisible();
      const finalUrl = page.url();
      const hostname = new URL(finalUrl).hostname;
      expect(hostname).toMatch(/awarecampus\.com|localhost/);
      expect(hostname).not.toMatch(/evil/i);
      // Middleware must strip external / cross-portal next from the address bar
      expect(finalUrl).not.toMatch(/evil\.example/i);
      expect(finalUrl).not.toMatch(/[?&]next=https?:/i);
      expect(finalUrl).not.toMatch(/[?&]next=%2f%2f/i);
      expect(finalUrl).not.toMatch(/[?&]next=\/\//i);
      qa.pass(`Open-redirect sanitized: ${url} → ${finalUrl}`);
    }

    // --- Cookie isolation: forged student JWT ---
    await context.clearCookies();
    await context.addCookies([
      {
        name: "ac_session",
        value: JWT_SHAPED,
        domain: new URL(
          process.env.PLAYWRIGHT_BASE_URL ?? "https://www.awarecampus.com",
        ).hostname,
        path: "/",
        httpOnly: true,
        secure: true,
        sameSite: "Lax",
      },
    ]);
    await page.goto("/learn");
    await expect(page).toHaveURL(/\/login/, { timeout: 20_000 });
    qa.pass("Forged student JWT cannot stay on /learn");

    await page.goto("/college");
    await expect(page).toHaveURL(/\/college\/login/, { timeout: 20_000 });
    qa.pass("Student-shaped cookie alone cannot open /college");

    // --- Cookie isolation: forged college JWT ---
    await context.clearCookies();
    await context.addCookies([
      {
        name: "ac_college_session",
        value: JWT_SHAPED,
        domain: new URL(
          process.env.PLAYWRIGHT_BASE_URL ?? "https://www.awarecampus.com",
        ).hostname,
        path: "/",
        httpOnly: true,
        secure: true,
        sameSite: "Lax",
      },
    ]);
    await page.goto("/college");
    await expect(page).toHaveURL(/\/college\/login/, { timeout: 20_000 });
    qa.pass("Forged college JWT cannot stay on /college");

    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login/, { timeout: 20_000 });
    qa.pass("College-shaped cookie alone cannot open student /dashboard");

    // --- HttpOnly session cookies ---
    await context.clearCookies();
    await context.addCookies([
      {
        name: "ac_session",
        value: "secret-should-not-leak",
        domain: new URL(
          process.env.PLAYWRIGHT_BASE_URL ?? "https://www.awarecampus.com",
        ).hostname,
        path: "/",
        httpOnly: true,
        secure: true,
        sameSite: "Lax",
      },
    ]);
    await page.goto("/login");
    const docCookie = await page.evaluate(() => document.cookie);
    expect(docCookie).not.toContain("ac_session");
    expect(docCookie).not.toContain("secret-should-not-leak");
    qa.pass("ac_session not readable from document.cookie");

    // --- API surface ---
    await context.clearCookies();

    const studentDash = await request.get("/api/bff/student/dashboard");
    expect(studentDash.status()).toBe(401);
    qa.pass("API: student dashboard without session → 401");

    const collegeDash = await request.get("/api/college/dashboard");
    expect([401, 403]).toContain(collegeDash.status());
    qa.pass(`API: college dashboard without session → ${collegeDash.status()}`);

    const adminLeak = await request.get("/api/bff/admin/institutions");
    expect(adminLeak.status()).toBe(404);
    qa.pass("API: admin BFF path not proxied (404)");

    const traversal = await request.get("/api/bff/student/../admin");
    expect([400, 404]).toContain(traversal.status());
    qa.pass("API: path traversal blocked");

    // Certificate verify — public but must not 500 on garbage
    const verify = await page.goto("/verify/not-a-valid-code");
    expect(verify?.status() ?? 0).toBeLessThan(500);
    qa.pass("Public verify: invalid code does not 500");

    // XSS reflection on login next
    let dialogOpened = false;
    page.on("dialog", () => {
      dialogOpened = true;
    });
    await page.goto("/login?next=%22%3E%3Cscript%3Ealert(1)%3C%2Fscript%3E");
    await expect(page.locator("body")).toBeVisible();
    expect(dialogOpened).toBe(false);
    qa.pass("XSS: login next param does not execute script");

    // Student register then try college console (cross-role)
    await context.clearCookies();
    const email = `qa.sec.${Date.now()}@awarecampus-e2e.test`;
    await page.goto("/register");
    await page.getByLabel(/^full name$/i).fill("QA Security");
    await page.getByLabel(/^email$/i).fill(email);
    await page.locator("#password").fill("QaTest@123!");
    await page
      .getByRole("checkbox", { name: /i.?ve read the privacy page/i })
      .click();
    await page.getByRole("button", { name: /create account/i }).click();
    await expect(page).toHaveURL(/\/onboarding|\/dashboard/, {
      timeout: 30_000,
    });
    qa.pass("Security: registered student session");

    await page.goto("/college");
    await expect(page).toHaveURL(/\/college\/login/, { timeout: 20_000 });
    qa.pass("Security: student session cannot open college console");

    await page.goto("/college/students");
    await expect(page).toHaveURL(/\/college\/login/, { timeout: 20_000 });
    qa.pass("Security: student session cannot open /college/students");

    // Student BFF with session should not be college APIs
    const collegeWithStudent = await page.request.get(
      "/api/college/dashboard",
    );
    expect([401, 403]).toContain(collegeWithStudent.status());
    qa.pass(
      `Security: college API with student browser → ${collegeWithStudent.status()}`,
    );

    // Security headers smoke (document response)
    const home = await request.get("/");
    const headers = home.headers();
    if (headers["strict-transport-security"]) {
      qa.pass("Headers: HSTS present");
    } else {
      qa.note("minor", "headers", "HSTS missing on /", JSON.stringify(headers));
    }
    if (headers["x-frame-options"] || headers["content-security-policy"]) {
      qa.pass("Headers: framing/CSP protection present");
    } else {
      qa.note(
        "minor",
        "headers",
        "No X-Frame-Options or CSP on document",
        "Check Vercel/app headers",
      );
    }
  } catch (err) {
    qa.fail(
      "Unhandled security audit exception",
      err instanceof Error ? err.message : String(err),
    );
    // Continue to write report; rethrow only if we have zero passes
    if (qa.passed.length === 0) throw err;
  } finally {
    qa.writeReport("qa-security-report.json", meta);
  }

  // Soft-fail Playwright if blockers recorded
  expect(
    qa.failed.length,
    `Security blockers:\n${qa.failed.join("\n")}`,
  ).toBe(0);
});
