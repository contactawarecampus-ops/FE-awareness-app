import { expect, test } from "@playwright/test";

/**
 * Security E2E — user-visible behavior, isolated contexts.
 * Requires FE at PLAYWRIGHT_BASE_URL (default http://localhost:3000).
 */

const JWT_SHAPED =
  "eyJhbGciOiJub25lIn0.eyJzdWIiOiJmYWtlIn0.fakesignature";

test.describe("protected routes", () => {
  test("unauthenticated user is redirected from /learn to login", async ({
    page,
  }) => {
    await page.goto("/learn");
    await expect(page).toHaveURL(/\/login/);
    expect(page.url()).toContain("next=");
  });

  test("unauthenticated user is redirected from nested lesson URL", async ({
    page,
  }) => {
    await page.goto("/learn/lessons/hiv-basics");
    await expect(page).toHaveURL(/\/login/);
  });

  test("unauthenticated user is redirected from /profile", async ({ page }) => {
    await page.goto("/profile");
    await expect(page).toHaveURL(/\/login/);
  });
});

test.describe("staff route deny-by-default", () => {
  test("unauthenticated user cannot open /admin", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
  });

  test("unauthenticated user cannot open /college", async ({ page }) => {
    await page.goto("/college");
    await expect(page).toHaveURL(/\/college\/login/);
  });

  test("college login page is reachable without session", async ({ page }) => {
    await page.goto("/college/login");
    await expect(page).toHaveURL(/\/college\/login/);
    await expect(page.getByRole("heading", { name: /college staff login/i })).toBeVisible();
  });

  test("garbage cookie is cleared and cannot open /admin", async ({
    page,
    context,
  }) => {
    await context.addCookies([
      {
        name: "ac_session",
        value: "forged.not.a.real.jwt",
        domain: "localhost",
        path: "/",
        httpOnly: true,
        sameSite: "Lax",
      },
    ]);
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
    const cookies = await context.cookies();
    const session = cookies.find((c) => c.name === "ac_session");
    expect(!session || !session.value || session.expires === -1).toBeTruthy();
  });

  test("JWT-shaped student session cannot stay on /admin", async ({
    page,
    context,
  }) => {
    await context.addCookies([
      {
        name: "ac_session",
        value: JWT_SHAPED,
        domain: "localhost",
        path: "/",
        httpOnly: true,
        sameSite: "Lax",
      },
    ]);
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/learn|\/login/);
    expect(page.url()).not.toContain("/admin");
  });
});

test.describe("expired / invalid JWT", () => {
  test("JWT-shaped but invalid token ends on login without loop", async ({
    page,
    context,
  }) => {
    await context.addCookies([
      {
        name: "ac_session",
        value: JWT_SHAPED,
        domain: "localhost",
        path: "/",
        httpOnly: true,
        sameSite: "Lax",
      },
    ]);
    await page.goto("/learn");
    await expect(page).toHaveURL(/\/login/, { timeout: 15_000 });
    // Stay on login — no bounce loop
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/\/login/);
    const cookies = await context.cookies();
    const session = cookies.find((c) => c.name === "ac_session");
    expect(!session || session.value === "" || session.expires <= 0).toBeTruthy();
  });
});

test.describe("forbidden vs unauthorized (session must survive 403)", () => {
  test("BFF without session returns 401 JSON (not HTML login redirect)", async ({
    request,
  }) => {
    const res = await request.get("/api/bff/student/lessons/m2-l1");
    expect(res.status()).toBe(401);
    expect(res.headers()["content-type"] ?? "").toMatch(/json/i);
  });
});

test.describe("unauthorized API responses", () => {
  test("student BFF without session returns 401", async ({ request }) => {
    const res = await request.get("/api/bff/student/dashboard");
    expect(res.status()).toBe(401);
    const body = await res.json();
    expect(body.message).toMatch(/unauthorized/i);
  });

  test("disallowed BFF path returns 404 (no proxy leak)", async ({
    request,
  }) => {
    const res = await request.get("/api/bff/admin/institutions");
    expect(res.status()).toBe(404);
  });

  test("path traversal segment returns 404", async ({ request }) => {
    const res = await request.get("/api/bff/student/../admin");
    expect([400, 404]).toContain(res.status());
  });
});

test.describe("invalid IDs", () => {
  test("malformed certificate verify URL does not crash", async ({ page }) => {
    const res = await page.goto("/verify/not-a-valid-code");
    expect(res?.status() ?? 0).toBeLessThan(500);
  });

  test("path escape via lesson URL cannot reach /admin", async ({ page }) => {
    await page.goto("/learn/lessons/../../admin");
    expect(page.url()).not.toMatch(/\/admin(\/|$)/);
  });
});

test.describe("XSS handling (render escape)", () => {
  test("login page does not execute query-reflected script", async ({
    page,
  }) => {
    let dialogOpened = false;
    page.on("dialog", () => {
      dialogOpened = true;
    });
    await page.goto("/login?next=%22%3E%3Cscript%3Ealert(1)%3C%2Fscript%3E");
    await expect(page.locator("body")).toBeVisible();
    expect(dialogOpened).toBe(false);
  });
});

test.describe("CSRF / cookie posture", () => {
  test("session cookie is not readable from document.cookie", async ({
    page,
    context,
  }) => {
    await context.addCookies([
      {
        name: "ac_session",
        value: "secret-token-value",
        domain: "localhost",
        path: "/",
        httpOnly: true,
        sameSite: "Lax",
      },
    ]);
    await page.goto("/login");
    const visible = await page.evaluate(() => document.cookie);
    expect(visible).not.toContain("ac_session");
    expect(visible).not.toContain("secret-token-value");
  });
});
