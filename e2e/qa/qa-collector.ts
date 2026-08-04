import { expect, type Page, type Request, type Response } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import {
  isExpectedHttpFailure,
  isIgnorableConsoleError,
  isIgnorableRequestFailure,
  isNotableSlowApi,
} from "./qa-noise";

export type Issue = {
  severity: "blocker" | "major" | "minor" | "info";
  area: string;
  title: string;
  detail: string;
};

export type NetFail = {
  url: string;
  method: string;
  status?: number;
  failure?: string;
  durationMs?: number;
};

export type QaCollector = {
  issues: Issue[];
  consoleErrors: string[];
  consoleWarnings: string[];
  networkFails: NetFail[];
  slowRequests: NetFail[];
  passed: string[];
  failed: string[];
  note: (
    severity: Issue["severity"],
    area: string,
    title: string,
    detail: string,
  ) => void;
  pass: (title: string) => void;
  fail: (title: string, detail: string) => void;
  attachMonitors: (page: Page) => void;
  writeReport: (name: string, meta: Record<string, unknown>) => string;
};

export function createQaCollector(): QaCollector {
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

  function attachMonitors(page: Page) {
    const started = new Map<Request, number>();

    page.on("console", (msg) => {
      const text = `[${msg.type()}] ${msg.text()}`;
      if (msg.type() === "error") {
        if (isIgnorableConsoleError(text)) return;
        consoleErrors.push(text);
      }
      if (msg.type() === "warning") consoleWarnings.push(text);
    });

    page.on("pageerror", (err) => {
      const text = `[pageerror] ${err.message}`;
      if (isIgnorableConsoleError(text)) return;
      consoleErrors.push(text);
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

      if (status >= 400 && !isExpectedHttpFailure(url, status)) {
        networkFails.push({ url, method, status, durationMs });
      }
      if (isNotableSlowApi(url, durationMs)) {
        slowRequests.push({ url, method, status, durationMs });
      }
    });

    page.on("requestfailed", (req) => {
      const failure = req.failure()?.errorText ?? "";
      if (isIgnorableRequestFailure(req.url(), failure)) return;
      networkFails.push({
        url: req.url(),
        method: req.method(),
        failure,
      });
    });
  }

  function writeReport(name: string, meta: Record<string, unknown>) {
    const dir = path.join(process.cwd(), "e2e/qa/artifacts");
    fs.mkdirSync(dir, { recursive: true });
    const uniqueConsole = [...new Set(consoleErrors)];
    const uniqueWarn = [...new Set(consoleWarnings)].slice(0, 40);
    const uniqueNet = networkFails.slice(0, 80);
    const uniqueSlow = [...slowRequests]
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
      ...meta,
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

    const out = path.join(dir, name);
    fs.writeFileSync(out, JSON.stringify(report, null, 2));
    console.log(`\n===== QA REPORT ${name} =====`);
    console.log(JSON.stringify(report.summary, null, 2));
    console.log(`Full report: ${out}`);
    return out;
  }

  return {
    issues,
    consoleErrors,
    consoleWarnings,
    networkFails,
    slowRequests,
    passed,
    failed,
    note,
    pass,
    fail,
    attachMonitors,
    writeReport,
  };
}

export async function expectNoCrash(page: Page) {
  await expect(page.locator("body")).toBeVisible();
}
