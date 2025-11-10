import {
  BeforeAll,
  AfterAll,
  Before,
  After,
  Status,
  formatterHelpers,
  ITestCaseHookParameter,
} from "@cucumber/cucumber";
import util from 'util';
import { Browser, BrowserContext, Page } from "@playwright/test";
import { fixture } from "../hooks/Pagefixture";
import {
  launchBrowserWithFallback,
  closeBrowser,
  BrowserType,
} from "../../../src/main/browser/browser";
import Log from "../hooks/until/logger";
const fs = require("fs-extra");
import * as path from "path";

let browser: Browser;
let context: BrowserContext;
let page: Page;

const HEADLESS_MODE = process.env.HEADLESS === "true";
const SCREENSHOT_DIR = path.join(process.cwd(), "test-results/screenshots");

BeforeAll(async function () {
  console.log("Starting BeforeAll hook... [hooks.ts version: 2025-05-05]");
  await fs.ensureDir(SCREENSHOT_DIR);
  // Global handlers to surface unhandled rejections/uncaught exceptions with details
  process.on('unhandledRejection', (reason, promise) => {
    try {
      console.error('Unhandled Promise Rejection at:', promise, 'reason:', util.inspect(reason, { depth: null }));
    } catch (e) {
      console.error('Unhandled Promise Rejection (inspect failed):', String(reason));
    }
  });

  process.on('uncaughtException', (err) => {
    try {
      console.error('Uncaught Exception:', util.inspect(err, { depth: null, showHidden: true }));
    } finally {
      // allow cucumber/playwright to handle test shutdown; do not exit immediately here.
    }
  });
});

Before(async function ({ pickle, gherkinDocument }: ITestCaseHookParameter) {
  const { line } = formatterHelpers.PickleParser.getPickleLocation({
    gherkinDocument,
    pickle,
  });
  const scenarioName = `${pickle.name}_${pickle.id}`;
  let attemptedBrowsers: BrowserType[] = [];
  let currentBrowserType: BrowserType = "chromium";

  const setupBrowser = async (): Promise<void> => {
    try {
      const { browser: newBrowser, browserType } = await launchBrowserWithFallback(
        {
          headless: HEADLESS_MODE,
          args: HEADLESS_MODE
            ? ["--no-sandbox", "--disable-dev-shm-usage"]
            : ["--start-maximized"],
        },
        attemptedBrowsers
      );
      browser = newBrowser;
      currentBrowserType = browserType;

      context = await browser.newContext(
        currentBrowserType === "chromium" ? { viewport: null } : {}
      );
      page = await context.newPage();
      fixture.page = page;

      await page.waitForLoadState("networkidle", {
        timeout: HEADLESS_MODE ? 120000 : 60000,
      });

      Log.testBegin(`${pickle.name}: ${line}`);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("Target page, context or browser has been closed") &&
        attemptedBrowsers.length < 2
      ) {
        console.warn(`Retrying with fallback browser...`);
        attemptedBrowsers.push(currentBrowserType);
        await page?.close().catch(() => {});
        await context?.close().catch(() => {});
        await closeBrowser(browser).catch(() => {});
        return setupBrowser();
      }

      console.error("Failed to set up browser:", error);
      throw error;
    }
  };

  await setupBrowser();
});


After(async function ({ result, pickle, gherkinDocument }: ITestCaseHookParameter) {
  console.log("Starting After hook... [hooks.ts version: 2025-05-05]");
  const { line } = formatterHelpers.PickleParser.getPickleLocation({
    gherkinDocument,
    pickle,
  });
  const scenarioName = `${pickle.name}_${pickle.id}`;
  const screenshotPath = path.join(SCREENSHOT_DIR, `${scenarioName}.png`);

  Log.testEnd(scenarioName, `${result?.status}`);

  try {
    if (result?.status === Status.FAILED && page) {
      const img = await page.screenshot({
        path: screenshotPath,
        type: "png",
        fullPage: true,
        timeout: 15000,
      });
      await this.attach(img, "image/png");
    }
  } catch (err) {
    console.warn("Failed to capture screenshot:", err);
  }

  try {
    if (page) await page.close();
    if (context) await context.close();
    if (browser) await closeBrowser(browser);
  } catch (err) {
    console.warn("Failed to close page/context/browser:", err);
  }

  try {
    if (page) await page.close();
    if (context) await context.close();
    if (browser) await closeBrowser(browser);
  } catch (err) {
    console.warn("Failed to close page/context/browser:", err);
  }
});

AfterAll(async function () {
  console.log("Starting AfterAll hook... [hooks.ts version: 2025-05-05]");
  try {
    if (fixture.logger) {
      fixture.logger.close();
    }
  } catch (error) {
    console.error(`Cleanup failed: ${error}`);
  }
});
