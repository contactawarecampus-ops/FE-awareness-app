import { expect, test } from "@playwright/test";

/**
 * Critical student journey smoke — requires FE + BE with seeded demo user.
 * Demo: student@democollege.edu / Student@123
 */
const DEMO_EMAIL = process.env.E2E_STUDENT_EMAIL ?? "student@democollege.edu";
const DEMO_PASSWORD = process.env.E2E_STUDENT_PASSWORD ?? "Student@123";

test.describe("student smoke journey", () => {
  test("login lands on learn, onboarding, or dashboard", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel(/^email$/i).fill(DEMO_EMAIL);
    await page.locator("#password").fill(DEMO_PASSWORD);
    await page.getByRole("button", { name: /sign in|log in/i }).click();

    await expect(page).toHaveURL(/\/(learn|onboarding|dashboard)/, {
      timeout: 20_000,
    });
    await expect(page.locator("body")).not.toContainText(/unable to sign in/i);
  });

  test("authenticated student can open learn hub", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel(/^email$/i).fill(DEMO_EMAIL);
    await page.locator("#password").fill(DEMO_PASSWORD);
    await page.getByRole("button", { name: /sign in|log in/i }).click();
    await expect(page).toHaveURL(/\/(learn|onboarding|dashboard)/, {
      timeout: 20_000,
    });

    // Finish onboarding if needed
    if (page.url().includes("/onboarding/privacy")) {
      await page.getByRole("button", { name: /got it|continue|accept/i }).click();
      await expect(page).toHaveURL(/\/onboarding\/language/, { timeout: 15_000 });
    }
    if (page.url().includes("/onboarding/language")) {
      await page.getByRole("button", { name: /continue|save|finish/i }).click();
      await expect(page).toHaveURL(/\/(learn|dashboard)/, { timeout: 15_000 });
    }

    await page.goto("/learn");
    await expect(page).toHaveURL(/\/learn/);
    await expect(page.getByRole("heading").first()).toBeVisible();
  });
});
