import { expect, test } from "@playwright/test";

test.describe("landing and contact flows", () => {
  test("homepage nav jumps to how it works", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /how it works/i }).first().click();
    await expect(page).toHaveURL(/#how-it-works/);
    await expect(page.locator("#how-it-works")).toBeVisible();
  });

  test("FAQ support CTA opens contact, not college register", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /contact support team/i }).click();
    await expect(page).toHaveURL(/\/contact/);
    await expect(
      page.getByRole("heading", { name: /get in touch/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /bring awarecampus to your college/i }),
    ).toHaveCount(0);
  });

  test("contact form submits a message", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel(/your name/i).fill("Flow Tester");
    await page.getByLabel(/^email$/i).fill("flow.tester@college.edu");
    await page
      .getByLabel(/message/i)
      .fill("This is an automated flow test of the contact form.");
    await page.getByRole("button", { name: /send message/i }).click();
    await expect(
      page.getByRole("heading", { name: /message sent/i }),
    ).toBeVisible({ timeout: 20_000 });
  });

  test("college registration page is at /for-colleges", async ({ page }) => {
    await page.goto("/for-colleges");
    await expect(
      page.getByRole("heading", { name: /bring awarecampus to your college/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /register your college/i }),
    ).toBeVisible();
  });

  test("student register is still /register", async ({ page }) => {
    await page.goto("/register");
    await expect(page.getByLabel(/^email$/i)).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /bring awarecampus to your college/i }),
    ).toHaveCount(0);
  });
});
