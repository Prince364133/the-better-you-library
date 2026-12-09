import { expect, test } from "@playwright/test";

test.describe("Interactive single-offer flows, strict payment gate, technical SEO & Web Vitals", () => {
  test("verifies Library 6-up/2-up ebook grid, BookDetailSheet -> direct ₹199 Checkout -> 180 Pay sheet & strict Thank You gate", async ({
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

    // Ensure Header has Library link & ₹199 button, zero sidemenu, zero Footer on /library
    await expect(
      page.getByRole("button", { name: "Open navigation menu" }),
    ).toHaveCount(0);
    await expect(page.locator("footer")).toHaveCount(0);

    // Verify flush sticky bottom Buy All 33 — ₹199 bar sits at viewport bottom
    const stickyBar = page.getByRole("region", {
      name: /Buy all 33 ebooks bar/i,
    });
    await expect(stickyBar).toBeVisible();
    const stickyBottomDelta = await page.evaluate(() => {
      const bar = document.querySelector("[data-sticky-buy-bar]");
      if (!bar) return 999;
      return Math.abs(window.innerHeight - bar.getBoundingClientRect().bottom);
    });
    expect(stickyBottomDelta).toBeLessThanOrEqual(2);

    // Tap first book card -> smooth BookDetailSheet opens
    await page.locator("main article button").first().click();
    const detailDialog = page.getByRole("dialog", { name: /Atomic Habits details/i });
    await expect(detailDialog).toBeVisible();

    // Switch to Hindi & click Buy All 33 Ebooks — ₹199 -> DIRECTLY opens Checkout Form bottom sheet
    await detailDialog.getByRole("button", { name: /Hindi/i }).click();
    await detailDialog
      .getByRole("button", { name: /Buy All 33 Ebooks — ₹199 \(Hindi\)/i })
      .click();

    const checkoutDialog = page.getByRole("dialog", {
      name: /Enter details for 180 Pay checkout/i,
    });
    await expect(checkoutDialog).toBeVisible();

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
    const failedPayApiResponses: Array<{ url: string; status: number }> = [];
    const onPayResponse = (res: { url: () => string; status: () => number }) => {
      if (res.url().includes("api.180core.cloud") && res.status() >= 400) {
        failedPayApiResponses.push({ url: res.url(), status: res.status() });
      }
    };
    page.on("response", onPayResponse);

    await checkoutDialog
      .getByRole("button", { name: /Pay ₹199 with 180 Pay/i })
      .click();

    const payModal = page.locator("#__180_core_modal_root__");
    await expect(payModal).toBeVisible({ timeout: 10_000 });
    const payFrameSrc = await payModal.locator("iframe").getAttribute("src");
    expect(payFrameSrc).toContain("pay.vaishora.com/checkout/");
    expect(payFrameSrc).not.toContain("/checkout/cs_");
    expect(payFrameSrc).toContain("amount=199");
    expect(payFrameSrc).toContain("currency=INR");

    const payFrame = payModal.frameLocator("iframe");
    await expect(payFrame.getByText("ebook self help")).toBeVisible({
      timeout: 15_000,
    });
    await expect(
      payFrame.getByRole("button", { name: /Pay ₹199\.00/i }),
    ).toBeVisible({ timeout: 10_000 });
    expect(failedPayApiResponses).toEqual([]);
    page.off("response", onPayResponse);

    await payModal.getByRole("button", { name: "Close" }).click();
    await expect(payModal).toBeHidden();

    // Ensure zero download URLs leak anywhere in Library DOM
    const html = await page.content();
    expect(html).not.toContain("drive.google.com");

    // /bundle routes must be removed (404)
    const bundleRes = await page.goto("/bundle", { waitUntil: "networkidle" });
    expect(bundleRes?.status()).toBe(404);
  });

  test("enforces strict /checkout/success payment gate (blocks unpaid visitors, unlocks Drive link only on verified PAID)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });

    // 1. Live session API creates a real 180 Pay session, while unpaid /api/delivery fails closed (402 / 404)
    const sessionRes = await page.request.post("/api/checkout/session", {
      data: { tierId: "complete-33", preferredLanguage: "Hindi" },
    });
    expect(sessionRes.status()).toBe(201);
    const sessionData = (await sessionRes.json()) as {
      ok: boolean;
      sessionId: string;
    };
    expect(sessionData.ok).toBe(true);
    expect(sessionData.sessionId).toBeTruthy();
    expect(sessionData.sessionId.startsWith("cs_")).toBe(false);

    const pendingDeliveryRes = await page.request.get(
      `/api/delivery?session_id=${encodeURIComponent(sessionData.sessionId)}`,
    );
    expect(pendingDeliveryRes.status()).toBe(402);
    const pendingBody = await pendingDeliveryRes.json();
    expect(pendingBody.verified).toBe(false);
    expect(pendingBody.deliveryUrl).toBeUndefined();

    const missingDeliveryRes = await page.request.get(
      "/api/delivery?session_id=cs_fake_unregistered_1234",
    );
    expect(missingDeliveryRes.status()).toBe(404);
    const missingBody = await missingDeliveryRes.json();
    expect(missingBody.deliveryUrl).toBeUndefined();

    // 2. Unpaid visitor hitting /checkout/success without session_id -> STRICTLY BLOCKED
    await page.goto("/checkout/success", { waitUntil: "networkidle" });
    await expect(page.getByText("Delivery Access Locked")).toBeVisible();
    await expect(
      page.getByText(/Paid 180 Pay verification required/i),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Download All 33 Ebooks/i }),
    ).toHaveCount(0);
    expect(await page.content()).not.toContain("drive.google.com");

    // 3. Verified PAID session via /api/delivery -> displays Thank You & opens Google Drive Download link
    const homeRawRes = await page.request.get("/");
    const homeRawHtml = await homeRawRes.text();
    const homeHeadHtml = homeRawHtml.slice(0, homeRawHtml.indexOf("</head>"));
    expect(homeHeadHtml).toContain("fbq('init', '1134798476127191');");
    expect(homeHeadHtml).toContain("fbq('track', 'PageView');");
    expect(homeHeadHtml).toContain("https://connect.facebook.net/en_US/fbevents.js");
    expect(homeHeadHtml).toContain(
      "https://www.facebook.com/tr?id=1134798476127191&ev=PageView&noscript=1",
    );
    expect(homeRawHtml).not.toContain("1171585855738015");

    const thankYouRawRes = await page.request.get("/checkout/success");
    const thankYouRawHtml = await thankYouRawRes.text();
    const thankYouHeadHtml = thankYouRawHtml.slice(
      0,
      thankYouRawHtml.indexOf("</head>"),
    );
    expect(thankYouHeadHtml).toContain("fbq('init', '1134798476127191');");
    expect(thankYouHeadHtml).toContain("fbq('track', 'PageView');");
    expect(thankYouHeadHtml).toContain(
      "https://www.facebook.com/tr?id=1134798476127191&ev=PageView&noscript=1",
    );
    expect(thankYouRawHtml).not.toContain("1171585855738015");

    await page.route("**/api/delivery**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          verified: true,
          orderId: "sess_verified_e2e_1234",
          deliveryUrl:
            "https://drive.google.com/drive/folders/verified-qa-check",
          approvedCount: 33,
        }),
      });
    });

    const purchaseLogs: string[] = [];
    page.on("console", (msg) => {
      if (msg.text().includes("Purchase fired")) {
        purchaseLogs.push(msg.text());
      }
    });

    await page.addInitScript(() => {
      const w = window as unknown as {
        __e2ePurchaseCalls?: unknown[][];
      };
      w.__e2ePurchaseCalls = w.__e2ePurchaseCalls ?? [];
      let currentFbq: unknown;
      Object.defineProperty(window, "fbq", {
        configurable: true,
        get() {
          return currentFbq;
        },
        set(fn) {
          if (typeof fn === "function") {
            currentFbq = new Proxy(fn as (...a: unknown[]) => unknown, {
              apply(target, thisArg, args) {
                if (args[0] === "track" && args[1] === "Purchase") {
                  w.__e2ePurchaseCalls?.push(args);
                }
                return Reflect.apply(target, thisArg, args);
              },
            });
          } else {
            currentFbq = fn;
          }
        },
      });
    });

    await page.goto(
      "/checkout/success?session_id=sess_verified_e2e_1234&lang=Hindi",
      { waitUntil: "networkidle" },
    );
    await expect(
      page.getByText(/Thank You • Payment Verified/i),
    ).toBeVisible();
    const thankYouHtml = await page.content();
    expect(thankYouHtml).toContain("1134798476127191");
    expect(thankYouHtml).not.toContain("1171585855738015");

    // Verify Purchase fired exactly once with eventID & storage flags, and stays 1 across 3 reloads
    const firstVisitCalls = await page.evaluate(() => {
      const w = window as unknown as { __e2ePurchaseCalls?: unknown[][] };
      return {
        calls: w.__e2ePurchaseCalls ?? [],
        localFlag: window.localStorage.getItem("purchase_fired_sess_verified_e2e_1234"),
        sessionFlag: window.sessionStorage.getItem("purchase_fired_sess_verified_e2e_1234"),
      };
    });
    expect(firstVisitCalls.calls).toHaveLength(1);
    expect(firstVisitCalls.calls[0]?.[2]).toMatchObject({
      value: 199,
      currency: "INR",
    });
    expect(firstVisitCalls.calls[0]?.[3]).toEqual({
      eventID: "purchase_sess_verified_e2e_1234",
    });
    expect(firstVisitCalls.localFlag).toBe("true");
    expect(firstVisitCalls.sessionFlag).toBe("true");
    expect(purchaseLogs).toEqual([
      "Purchase fired purchase_sess_verified_e2e_1234",
    ]);

    for (let i = 0; i < 3; i++) {
      await page.reload({ waitUntil: "networkidle" });
      await expect(
        page.getByText(/Thank You • Payment Verified/i),
      ).toBeVisible();
      const reloadCalls = await page.evaluate(() => {
        const w = window as unknown as { __e2ePurchaseCalls?: unknown[][] };
        return w.__e2ePurchaseCalls ?? [];
      });
      expect(reloadCalls).toHaveLength(0);
    }
    expect(purchaseLogs).toHaveLength(1);
    const downloadLink = page.getByRole("link", {
      name: /Download All 33 Ebooks \(Open Google Drive\)/i,
    });
    await expect(downloadLink).toBeVisible();
    await expect(downloadLink).toHaveAttribute(
      "href",
      "https://drive.google.com/drive/folders/verified-qa-check",
    );

    const robotsMeta = await page
      .locator('meta[name="robots"]')
      .getAttribute("content");
    expect(robotsMeta).toContain("noindex");
    expect(robotsMeta).toContain("nofollow");
  });

  test("verifies contact form, rendered technical SEO tags, JSON-LD, sitemap.xml, robots.txt, OG image & 404", async ({
    page,
  }) => {
    await page.goto("/contact", { waitUntil: "networkidle" });
    await page
      .getByRole("button", {
        name: /Validate & Prepare Message|Open Prefilled Gmail Draft/i,
      })
      .click();
    await expect(page.getByLabel(/Full Name/i)).toBeFocused();
    await expect(page.getByRole("alert").first()).toContainText(/Please fix/i);

    await page.getByLabel(/Full Name/i).fill("Morgan Reader");
    await page.getByLabel(/Email Address/i).fill("morgan@example.com");
    await page
      .getByLabel(/Your Message/i)
      .fill("Interested in confirming all 33 Hindi + English ebook files.");
    await page.getByRole("checkbox").uncheck();
    await page
      .getByRole("button", { name: /Validate & Prepare Message/i })
      .click();
    await expect(
      page.getByRole("button", { name: /Copy Message to Clipboard/i }),
    ).toBeVisible();

    for (const route of ["/", "/library", "/about", "/faq", "/contact"]) {
      await page.goto(route, { waitUntil: "networkidle" });
      await expect(
        page.getByRole("region", { name: /Buy all 33 ebooks bar/i }),
      ).toBeVisible();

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

    const sitemapRes = await page.request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("/library");
    expect(sitemapXml).not.toContain("/bundle");
    expect(sitemapXml).not.toContain("/checkout");
    expect(sitemapXml).not.toContain("/api");

    const robotsRes = await page.request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("Disallow: /api/");
    expect(robotsTxt).not.toContain("Disallow: /checkout/");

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
          lcpMs: obs.lcp,
          cls: Number(obs.cls.toFixed(4)),
        };
      });

      expect(perf.cls).toBeLessThan(0.1);
      expect(perf.lcpMs).toBeLessThan(4000);
      vitals[route] = perf;
    }

    console.log("PLAYWRIGHT_WEB_VITALS:", JSON.stringify(vitals));
  });

  test("renders all 3 Cloudflare R2 HLS autoplay videos with posters, attributes, and accessible controls", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const containers = page.locator("[data-hls-video]");
    await expect(containers).toHaveCount(3);

    const ids = await containers.evaluateAll((els) =>
      els.map((el) => ({
        id: el.getAttribute("data-hls-video"),
        src: el.getAttribute("data-hls-src"),
      })),
    );
    expect(ids.map((x) => x.id)).toEqual([
      "mindset-shift",
      "next-chapter-doors",
      "mirror-transformation",
    ]);
    for (const item of ids) {
      expect(item.src).toContain(".r2.dev/reels/");
      expect(item.src).toMatch(/\/master\.m3u8$/);
    }

    const videoProps = await page.locator("video").evaluateAll((elements) =>
      (elements as HTMLVideoElement[]).map((v) => ({
        poster: v.getAttribute("poster") || "",
        muted: v.muted,
        playsInline: v.playsInline,
        loop: v.loop,
        autoplay: v.autoplay,
      })),
    );
    expect(videoProps).toHaveLength(3);
    for (const vp of videoProps) {
      expect(vp.poster).toContain("/poster.jpg");
      expect(vp.muted).toBe(true);
      expect(vp.playsInline).toBe(true);
      expect(vp.loop).toBe(true);
      expect(vp.autoplay).toBe(true);
    }

    const firstVideo = containers.first();
    await firstVideo.scrollIntoViewIfNeeded();
    const unmuteBtn = firstVideo.getByRole("button", { name: /Unmute /i });
    await unmuteBtn.click();
    await expect(
      firstVideo.getByRole("button", { name: /^Mute /i }),
    ).toBeVisible();
  });
});
