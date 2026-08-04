import { expect, test, devices } from "@playwright/test";

const staffEmail =
  process.env.E2E_STAFF_EMAIL?.trim() || "dean@democollege.edu";
const staffPassword =
  process.env.E2E_STAFF_PASSWORD?.trim() || "Staff@123";

test.use({
  ...devices["iPhone 13"],
  defaultBrowserType: "chromium",
  viewport: { width: 390, height: 844 },
});

test("college console shows desktop preference dialog on phone", async ({
  page,
}) => {
  await page.goto("/college/login");
  await page.locator('input[type="email"]').fill(staffEmail);
  await page.locator('input[type="password"]').fill(staffPassword);
  await page.getByRole("button", { name: /sign in|log in|continue/i }).click();
  await page.waitForURL(/\/college(?!\/login)/, { timeout: 20_000 });

  await expect(page.getByText("Best viewed on desktop")).toBeVisible({
    timeout: 10_000,
  });
  await expect(page.getByRole("button", { name: /continue on phone/i })).toBeVisible();

  const narrow = await page.evaluate(
    () => window.matchMedia("(max-width: 767px)").matches,
  );
  expect(narrow).toBe(true);
});
