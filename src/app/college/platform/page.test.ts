import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import PlatformPage from "./page";

const { token, fetchDashboard } = vi.hoisted(() => ({
  token: vi.fn((): string | null => "staff"),
  fetchDashboard: vi.fn(),
}));
vi.mock("@/lib/server/college-session", () => ({
  getCollegeSessionToken: token,
  clearCollegeSessionCookie: vi.fn(),
}));
vi.mock("@/lib/server/backend", () => ({ backendFetch: fetchDashboard }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(url);
  },
}));
vi.mock("@/components/brand/logo", () => ({ BrandLockup: () => null }));

it("requires a staff session before loading", async () => {
  token.mockReturnValueOnce(null);
  await expect(PlatformPage()).rejects.toThrow(
    "/college/login?next=/college/platform",
  );
  expect(fetchDashboard).not.toHaveBeenCalled();
});

it("returns ordinary staff to their own console", async () => {
  fetchDashboard.mockResolvedValueOnce({ ok: false, status: 403 });
  await expect(PlatformPage()).rejects.toThrow("/college");
  expect(fetchDashboard).toHaveBeenCalledWith("/admin/dashboard", {
    token: "staff",
  });
});

it.each([
  [401, "session expired"],
  [502, "data is unavailable"],
] as const)("handles %i", async (status, message) => {
  fetchDashboard.mockResolvedValueOnce({ ok: false, status });
  expect(renderToStaticMarkup(await PlatformPage())).toContain(message);
});

it("renders the empty state for an authorised user", async () => {
  fetchDashboard.mockResolvedValueOnce({
    ok: true,
    data: { generatedAt: new Date().toISOString(), institutions: [] },
  });
  expect(renderToStaticMarkup(await PlatformPage())).toContain(
    "No partner institutions",
  );
});
