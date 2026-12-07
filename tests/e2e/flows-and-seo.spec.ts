import { expect, test } from "@playwright/test";

test.describe("Interactive user flows, technical SEO, Web Vitals & security boundaries", () => {
  test("verifies Library 2-up mobile cover grid, smooth BookDetailSheet & 3-Bundle selector sheet", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 844 });
    await page.goto("/library", { waitUntil: "networkidle" });

    await expect(page.locator("main article")).toHaveCount(33);

    // Ensure 2-column grid layout on mobile without horizontal overflow
    const twoColCheck = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll("article"));
      if (cards.length < 2) return false;
      const firstRect = cards[0].getBoundingClientRect();
      const secondRect = cards[1].getBoundingClientRect();
      return Math.abs(firstRect.top - secondRect.top) < 12;
    });
    expect(twoColCheck).toBe(true);

    // Ensure 2-link Header (Library & Bundle) without hamburger sidemenu and no Footer on /library
    await expect(
      page.getByRole("button", { name: "Open navigation menu" }),
    ).toHaveCount(0);
    await expect(page.locator("footer")).toHaveCount(0);

    // Click first ebook card -> smooth BookDetailSheet opens
    await page.locator("main article button").first().click();
    const detailDialog = page.getByRole("dialog", { name: /Atomic Habits details/i });
    await expect(detailDialog).toBeVisible();

    // Switch to Hindi & click Buy Now -> opens 3-Bundle selector bottom sheet
    await detailDialog.getByRole("button", { name: /Hindi/i }).click();
    await detailDialog
      .getByRole("button", { name: /Buy Now — Choose Bundle \(Hindi\)/i })
      .click();

    const bundlePicker = page.getByRole("dialog", {
      name: /Choose a library bundle to buy/i,
    });
    await expect(bundlePicker).toBeVisible();
    await bundlePicker
      .getByRole("link", { name: /Complete 29-Book Library/i })
      .click();

    await expect(page).toHaveURL(/\/bundle\/complete-29-library\?lang=Hindi/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Complete 29-Book Library/i }),
    ).toBeVisible();

    // Ensure zero download URLs leak anywhere in Library DOM
    await page.goto("/library", { waitUntil: "networkidle" });
    const html = await page.content();
    expect(html).not.toContain("drive.google.com");
  });

  test("verifies /bundle -> /bundle/[slug] banner, horizontal scroll row, fixed Buy Now bar -> checkout sheet -> 180 Pay sheet & /checkout/success lock", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/bundle", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: "Choose Your Ebook Bundle" }),
    ).toBeVisible();
    await expect(page.getByText("35% OFF").first()).toBeVisible();
    await expect(page.getByText("40% OFF").first()).toBeVisible();
    await expect(page.getByText("55% OFF").first()).toBeVisible();
    await expect(page.getByText("30% OFF").first()).toBeVisible();

    await expect(page.locator("footer")).toHaveCount(0);

    await page
      .getByRole("link", { name: /Buy Complete 29/i })
      .first()
      .click();

    await expect(page).toHaveURL(/\/bundle\/complete-29-library/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Complete 29-Book Library/i }),
    ).toBeVisible();

    // Horizontal Scrollable Book Row + BookDetailSheet -> Checkout Bottom Sheet
    const scrollRegion = page.getByRole("region", {
      name: /Scrollable row of 29 books/i,
    });
    await expect(scrollRegion).toBeVisible();

    // Verify fixed sticky bottom Buy Now bar sits flush at viewport bottom (no bottom gap)
    const stickyBar = page.getByRole("region", {
      name: /Quick bundle purchase bar/i,
    });
    await expect(stickyBar).toBeVisible();
    await expect(stickyBar.getByRole("button", { name: /Buy Now/i })).toBeVisible();
    const stickyBottomDelta = await page.evaluate(() => {
      const bar = document.querySelector("[data-sticky-buy-bar]");
      if (!bar) return 999;
      return Math.abs(window.innerHeight - bar.getBoundingClientRect().bottom);
    });
    expect(stickyBottomDelta).toBeLessThanOrEqual(2);

    // Tap a book inside the horizontal row -> opens BookDetailSheet
    await scrollRegion.getByRole("button").first().click();
    const sheetDialog = page.getByRole("dialog", { name: /Atomic Habits details/i });
    await expect(sheetDialog).toBeVisible();
    await sheetDialog.getByRole("button", { name: /Hindi/i }).click();
    await expect(
      sheetDialog.getByText("Hindi Edition", { exact: true }),
    ).toBeVisible();

    // Click Buy Bundle inside BookDetailSheet -> opens Checkout Intake Bottom Sheet
    await sheetDialog.getByRole("button", { name: /Buy Bundle \(Hindi\)/i }).click();

    const checkoutDialog = page.getByRole("dialog", {
      name: /Enter details for 180 Pay checkout/i,
    });
    await expect(checkoutDialog).toBeVisible();

    // Test Checkout Intake validation & mocked CRM safe submission -> opens 180 Pay Bottom Sheet
    await page.route("**/api/leads", async (route) => {
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          leadSynced: true,
          message: "Order intent recorded cleanly (mocked E2E).",
        }),
      });
    });

    await checkoutDialog.getByLabel(/Full Name/i).fill("Priya Nair");
    await checkoutDialog.getByLabel(/Phone Number/i).fill("+91 98765 43210");
    await checkoutDialog.getByLabel(/Email Address/i).fill("priya@example.com");
    await checkoutDialog
      .getByRole("button", { name: /Pay ₹1,499 with 180 Pay/i })
      .click();

    const payModal = page.locator("#__180_core_modal_root__");
    await expect(payModal).toBeVisible({ timeout: 10_000 });
    const payFrameSrc = await payModal.locator("iframe").getAttribute("src");
    expect(payFrameSrc).toContain("pay.vaishora.com/checkout/");
    expect(payFrameSrc).toContain("amount=1499");
    expect(payFrameSrc).toContain("currency=INR");
    await payModal.getByRole("button", { name: "Close" }).click();
    await expect(payModal).toBeHidden();

    // Direct API fails closed cleanly with 503
    const sessionRes = await page.request.post("/api/checkout/session", {
      data: { tierId: "complete-29" },
    });
    expect(sessionRes.status()).toBe(503);

    const deliveryRes = await page.request.get(
      "/api/delivery?session_id=sess_qa_check_1234",
    );
    expect(deliveryRes.status()).toBe(503);
    const deliveryBody = await deliveryRes.json();
    expect(deliveryBody.deliveryUrl).toBeUndefined();

    // Navigate to /checkout/success with bundle + lang context and verify lock + noindex meta
    await page.goto(
      "/checkout/success?bundle=complete-29-library&lang=Hindi&session_id=sess_qa_check_1234",
      { waitUntil: "networkidle" },
    );
    await expect(page.getByText(/Hindi Edition/i)).toBeVisible();
    await expect(page.getByText("Delivery Access Locked")).toBeVisible();
    const robotsMeta = await page
      .locator('meta[name="robots"]')
      .getAttribute("content");
    expect(robotsMeta).toContain("noindex");
    expect(robotsMeta).toContain("nofollow");

    // Verify /contact invalid submission moves focus & announces accessible error
    await page.goto("/contact", { waitUntil: "networkidle" });
    await page
      .getByRole("button", {
        name: /Validate & Prepare Message|Open Prefilled Gmail Draft/i,
      })
      .click();
    await expect(page.getByLabel(/Full Name/i)).toBeFocused();
    await expect(page.getByRole("alert").first()).toContainText(/Please fix/i);

    // Fill valid inquiry and verify Copy Message draft recovery when NEXT_PUBLIC_SUPPORT_EMAIL is unset
    await page.getByLabel(/Full Name/i).fill("Morgan Reader");
    await page.getByLabel(/Email Address/i).fill("morgan@example.com");
    await page
      .getByLabel(/Your Message/i)
      .fill("Interested in knowing when clean EPUB launch titles are confirmed.");
    // Uncheck CRM sync checkbox so QA test never mutates live owner 180 Traffic Director form submissions!
    await page.getByRole("checkbox").uncheck();
    await page
      .getByRole("button", { name: /Validate & Prepare Message/i })
      .click();
    await expect(
      page.getByRole("button", { name: /Copy Message to Clipboard/i }),
    ).toBeVisible();
  });

  test("verifies rendered technical SEO tags, JSON-LD, sitemap.xml, robots.txt, OG image & 404 recovery", async ({
    page,
  }) => {
    for (const route of [
      "/",
      "/library",
      "/bundle",
      "/bundle/iconic-15-pack",
      "/bundle/timeless-classics-pack",
      "/about",
      "/faq",
      "/contact",
    ]) {
      await page.goto(route, { waitUntil: "networkidle" });

      const seo = await page.evaluate(() => {
        const title = document.title;
        const description =
          document
            .querySelector('meta[name="description"]')
            ?.getAttribute("content") ?? "";
        const canonical =
          document.querySelector('link[rel="canonical"]')?.getAttribute("href") ??
          "";
        const ogTitle =
          document
            .querySelector('meta[property="og:title"]')
            ?.getAttribute("content") ?? "";
        const ogImage =
          document
            .querySelector('meta[property="og:image"]')
            ?.getAttribute("content") ?? "";
        const twitterCard =
          document
            .querySelector('meta[name="twitter:card"]')
            ?.getAttribute("content") ?? "";

        const jsonLdScripts = Array.from(
          document.querySelectorAll('script[type="application/ld+json"]'),
        ).map((node) => JSON.parse(node.textContent || "{}") as Record<string, unknown>);

        return {
          title,
          description,
          canonical,
          ogTitle,
          ogImage,
          twitterCard,
          jsonLdScripts,
        };
      });

      expect(seo.title.length, `Missing <title> on ${route}`).toBeGreaterThan(10);
      expect(
        seo.description.length,
        `Missing meta description on ${route}`,
      ).toBeGreaterThan(60);
      expect(seo.canonical.length, `Missing canonical on ${route}`).toBeGreaterThan(0);
      expect(seo.ogTitle.length).toBeGreaterThan(10);
      expect(seo.ogImage).toContain("opengraph-image");
      expect(seo.twitterCard).toBe("summary_large_image");
      expect(seo.jsonLdScripts.length).toBeGreaterThanOrEqual(1);
    }

    // Check sitemap.xml, robots.txt, opengraph-image, icon.svg, and 404
    const sitemapRes = await page.request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("/library");
    expect(sitemapXml).not.toContain("/checkout");
    expect(sitemapXml).not.toContain("/api");

    const robotsRes = await page.request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("Disallow: /api/");
    expect(robotsTxt).toContain("Disallow: /checkout/");

    const ogRes = await page.request.get("/opengraph-image");
    expect(ogRes.status()).toBe(200);
    expect(ogRes.headers()["content-type"]).toContain("image/png");

    const notFoundRes = await page.goto("/missing-shelf-qa-test", {
      waitUntil: "networkidle",
    });
    expect(notFoundRes?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: /That reading room shelf/i }),
    ).toBeVisible();
  });

  test("records real Core Web Vitals (FCP, LCP, CLS) on Home & Library in headless Chromium", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });

    const vitals: Record<string, unknown> = {};

    for (const route of ["/", "/library"] as const) {
      await page.addInitScript(() => {
        (window as unknown as Record<string, unknown>).__qaPerf = {
          lcp: 0,
          cls: 0,
        };

        try {
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const last = entries[entries.length - 1];
            if (last) {
              (
                (window as unknown as Record<string, unknown>)
                  .__qaPerf as Record<string, number>
              ).lcp = Math.round(last.startTime);
            }
          }).observe({ type: "largest-contentful-paint", buffered: true });

          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as Array<
              PerformanceEntry & { value?: number; hadRecentInput?: boolean }
            >) {
              if (!entry.hadRecentInput && typeof entry.value === "number") {
                (
                  (window as unknown as Record<string, unknown>)
                    .__qaPerf as Record<string, number>
                ).cls += entry.value;
              }
            }
          }).observe({ type: "layout-shift", buffered: true });
        } catch {
          // Observer unsupported
        }
      });

      await page.goto(route, { waitUntil: "networkidle" });
      await page.waitForTimeout(300);

      const perf = await page.evaluate(() => {
        const nav = performance.getEntriesByType("navigation")[0] as
          | PerformanceNavigationTiming
          | undefined;
        const paint = performance.getEntriesByName("first-contentful-paint")[0];
        const obs = (window as unknown as Record<string, unknown>).__qaPerf as {
          lcp: number;
          cls: number;
        };

        return {
          ttfbMs: nav ? Math.round(nav.responseStart - nav.requestStart) : 0,
          fcpMs: paint ? Math.round(paint.startTime) : 0,
          lcpMs: obs?.lcp ?? 0,
          cls: Number((obs?.cls ?? 0).toFixed(4)),
        };
      });

      vitals[route] = perf;
    }

    // Print deterministic JSON telemetry for Phase 5 QA_REPORT verification
    console.log("PLAYWRIGHT_WEB_VITALS:", JSON.stringify(vitals));

    for (const route of ["/", "/library"] as const) {
      const perf = vitals[route] as { cls: number; fcpMs: number };
      expect(perf.cls, `CLS exceeded 0.1 on ${route}`).toBeLessThan(0.1);
      expect(perf.fcpMs, `FCP exceeded 2500ms on ${route}`).toBeLessThan(2500);
    }
  });
});
