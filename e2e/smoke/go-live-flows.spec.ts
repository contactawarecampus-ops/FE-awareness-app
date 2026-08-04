import { expect, test } from "@playwright/test";

/**
 * Local go-live smoke across college staff + student paths.
 * Requires FE + BE with seeded demos.
 */

const STUDENT_EMAIL = process.env.E2E_STUDENT_EMAIL ?? "student@democollege.edu";
const STUDENT_PASSWORD = process.env.E2E_STUDENT_PASSWORD ?? "Student@123";
const STAFF_EMAIL = process.env.E2E_STAFF_EMAIL ?? "dean@democollege.edu";
const STAFF_PASSWORD = process.env.E2E_STAFF_PASSWORD ?? "Staff@123";

test.describe.configure({ mode: "serial", timeout: 6 * 60_000 });

test("college staff: login and open console pages", async ({ page }) => {
  await page.goto("/college/login");
  await page.getByLabel(/work email/i).fill(STAFF_EMAIL);
  await page.locator("#password").fill(STAFF_PASSWORD);
  await page.getByRole("button", { name: /sign in/i }).click();
  await expect(page).not.toHaveURL(/\/college\/login/, { timeout: 25_000 });
  await expect(page).toHaveURL(/\/college(\/|$|\?)/);

  for (const path of [
    "/college",
    "/college/students",
    "/college/analytics",
    "/college/reports",
    "/college/invitations",
  ]) {
    await page.goto(path);
    await expect(page).not.toHaveURL(/\/college\/login/);
    await expect(page).toHaveURL(new RegExp(path.replace(/\//g, "\\/")));
    await expect(page.locator("body")).not.toContainText(/unable to sign in/i);
  }
});

test("college staff: open a programme report", async ({ page }) => {
  await page.goto("/college/login");
  await page.getByLabel(/work email/i).fill(STAFF_EMAIL);
  await page.locator("#password").fill(STAFF_PASSWORD);
  await page.getByRole("button", { name: /sign in/i }).click();
  await expect(page).not.toHaveURL(/\/college\/login/, { timeout: 25_000 });

  await page.goto("/college/reports/hiv-sexual-health");
  await expect(page).not.toHaveURL(/\/college\/login/);
  await expect(page.locator("body")).toContainText(
    /outcome report|hiv|completion|invited|executive summary/i,
  );
});

test("student: login, open learn, certificate/hub pages", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel(/^email$/i).fill(STUDENT_EMAIL);
  await page.locator("#password").fill(STUDENT_PASSWORD);
  await page.getByRole("button", { name: /sign in|log in/i }).click();
  await expect(page).toHaveURL(/\/(learn|onboarding|dashboard)/, {
    timeout: 25_000,
  });

  if (page.url().includes("/onboarding/privacy")) {
    await page.getByRole("button", { name: /got it|continue|accept/i }).click();
  }
  if (page.url().includes("/onboarding/language")) {
    await page.getByRole("button", { name: /continue|save|finish/i }).click();
  }

  await page.goto("/learn");
  await expect(page).toHaveURL(/\/learn/);
  await expect(page.getByRole("heading").first()).toBeVisible();

  await page.goto("/hub");
  await expect(page).toHaveURL(/\/hub/);

  await page.goto("/certificate");
  await expect(page).toHaveURL(/\/certificate/);
  await expect(page.locator("body")).toBeVisible();
});

test("independent register page is reachable", async ({ page }) => {
  await page.goto("/register");
  await expect(
    page.getByRole("heading", { name: /create your account|register|sign up/i }),
  ).toBeVisible();
  await expect(page.getByLabel(/^email$/i)).toBeVisible();
});
