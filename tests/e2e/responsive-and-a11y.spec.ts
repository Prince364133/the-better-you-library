import fs from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const VIEWPORT_WIDTHS = [320, 375, 430, 768, 1024, 1280, 1440, 1920] as const;

const CORE_ROUTES = [
  "/",
  "/library",
  "/about",
  "/faq",
  "/contact",
  "/terms",
  "/copyright",
] as const;

const SCREENSHOT_DIR = path.resolve(process.cwd(), "docs", "screenshots");

test.describe("Multi-device responsive layout, console health & WCAG 2.2 AA audit", () => {
  test("verifies zero horizontal overflow & zero console/network errors across all 8 required viewport widths", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    const badResponses: string[] = [];

    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("/api/")) {
        badResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    for (const width of VIEWPORT_WIDTHS) {
      const height = width < 768 ? 844 : 900;
      await page.setViewportSize({ width, height });

      // Check core high-density pages at every single viewport width
      for (const route of ["/", "/library", "/about", "/faq", "/contact"]) {
        await page.goto(route, { waitUntil: "networkidle" });

        const metrics = await page.evaluate(async () => {
          await document.fonts.ready;
          const imgs = Array.from(document.querySelectorAll("img"));
          for (const img of imgs) {
            img.scrollIntoView({ behavior: "instant", block: "center" });
            if (!img.complete) {
              await new Promise<void>((resolve) => {
                const done = () => resolve();
                img.addEventListener("load", done, { once: true });
                img.addEventListener("error", done, { once: true });
                setTimeout(done, 1500);
              });
            }
          }
          window.scrollTo({ top: 0, behavior: "instant" });
          for (const scroller of Array.from(document.querySelectorAll('[role="region"]'))) {
            (scroller as HTMLElement).scrollLeft = 0;
          }

          const doc = document.documentElement;
          const bodyRect = document.body.getBoundingClientRect();
          const h1Count = document.querySelectorAll("h1").length;
          const brokenImgList = imgs
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.getAttribute("src") || img.alt);
          return {
            scrollWidth: doc.scrollWidth,
            clientWidth: doc.clientWidth,
            bodyWidth: Math.round(bodyRect.width),
            h1Count,
            brokenImages: brokenImgList.length,
            brokenImgList,
            fontsStatus: document.fonts.status,
          };
        });

        expect(
          metrics.scrollWidth,
          `Horizontal overflow on ${route} at ${width}px`,
        ).toBeLessThanOrEqual(metrics.clientWidth);
        expect(metrics.h1Count, `Single h1 on ${route}`).toBe(1);
        expect(
          metrics.brokenImages,
          `Broken images on ${route}: ${metrics.brokenImgList.join(", ")}`,
        ).toBe(0);
        expect(metrics.fontsStatus).toBe("loaded");

        // Capture visual verification screenshots at representative breakpoints
        if (route === "/" && width === 320) {
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, "home-320.png"),
            fullPage: true,
          });
        }
        if (route === "/" && width === 1440) {
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, "home-1440.png"),
            fullPage: true,
          });
        }
        if (route === "/library" && width === 375) {
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, "library-375.png"),
            fullPage: false,
          });
        }
        if (route === "/library" && width === 1280) {
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, "library-1280.png"),
            fullPage: false,
          });
        }
        if (route === "/about" && width === 1280) {
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, "about-1280.png"),
            fullPage: false,
          });
        }
        if (route === "/faq" && width === 1280) {
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, "faq-1280.png"),
            fullPage: false,
          });
        }
        if (route === "/contact" && width === 768) {
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, "contact-768.png"),
            fullPage: false,
          });
        }
      }
    }

    expect(pageErrors, "Uncaught page errors").toEqual([]);
    expect(consoleErrors, "Browser console errors").toEqual([]);
    expect(badResponses, "Unexpected >=400 HTTP responses").toEqual([]);
  });

  test("passes automated @axe-core WCAG 2.0/2.1/2.2 A+AA audit on desktop and mobile across core routes", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    for (const width of [375, 1280] as const) {
      await page.setViewportSize({ width, height: 900 });

      for (const route of CORE_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();

        expect(
          results.violations,
          `Axe violations on ${route} at ${width}px: ${JSON.stringify(results.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })))}`,
        ).toEqual([]);
      }
    }
  });

  test("supports keyboard-only navigation, SkipToContent, Header Library + ₹199 CTA, and Home footer behavior", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Tab once -> SkipToContent focus
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();

    // Activate skip link -> lands cleanly on #main-content
    await page.keyboard.press("Enter");
    const mainEl = page.locator("#main-content");
    await expect(mainEl).toBeFocused();

    // Header has Library link & ₹199 Buy CTA without hamburger sidemenu; Footer shows on Home
    const primaryNav = page.getByRole("navigation", { name: "Primary" });
    await expect(primaryNav.getByRole("link")).toHaveCount(1);
    await expect(primaryNav.getByRole("link", { name: "Library" })).toBeVisible();
    await expect(
      page.locator("header").getByRole("button", { name: /₹199/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Open navigation menu" }),
    ).toHaveCount(0);
    await expect(page.locator("footer")).toHaveCount(1);
  });
});
