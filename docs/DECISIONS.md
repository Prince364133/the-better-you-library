# DECISIONS.md — Architecture, Product, Design & Legal Decision Log
## Project: The Better You Library

> **Purpose:** Tracks major project decisions with context, alternatives evaluated, and concrete downstream consequences. Decisions tagged `[PROVISIONAL]` require owner confirmation before live launch or paid transactions.

---

### DEC-001 — Frontend & Rendering Stack Selection
- **Date:** 2026-12-07
- **Status:** `[ACCEPTED FOR BUILD — Verify Hosting Host Preference]`
- **Context:** The repository currently has no framework or `package.json`. The business requires strong US technical SEO (per-route metadata, canonical URLs, JSON-LD, `sitemap.xml`, `robots.txt`), exceptional multi-device responsiveness (`320px–2560px+`), Core Web Vitals performance, strict TypeScript rights-gating, and **₹0/month hosting** within a ₹5,000 INR total budget.
- **Decision:** Use **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 (CSS-first `@theme` mapped 1:1 from `DESIGN_TOKENS.md`) + Vitest + React Testing Library + Playwright**. Configure marketing/catalog routes as static/SSG-prerendered pages paired with server Route Handlers (`/api/checkout/session`, `/api/webhooks/180`, `/api/leads`, `/api/delivery`) deployable at **₹0/month** on **Cloudflare Workers (via OpenNext / vinext)** or **Vercel Hobby**.
- **Alternatives Considered:**
  1. *Plain static HTML/CSS/JS:* Lowest bundle size, but lacks typed component architecture, automated `sitemap.ts`/`robots.ts`, built-in image/font optimization, and scalable maintainability for future `/articles` SEO expansion.
  2. *Astro:* Great for content sites, but Next.js App Router matches `PROMPT.md`'s recommended `src/app/` structure, `next/font`, `next/image`, and React testing/view-transition tooling directly.
  3. *Hosted Payhip/Gumroad storefront alone:* Weak editorial storytelling, weak technical SEO, limited multi-device layout craft, and poor brand differentiation against $1–$4 Etsy dumps. Best used strictly as the **external checkout/fulfillment endpoint** once verified, while our custom Next.js site serves as the brand/SEO/conversion flagship.
- **Consequences:** Clean modular separation (`src/app/`, `src/components/`, `src/data/`, `src/lib/`, `src/config/`, `tests/`), zero recurring hosting cost, and built-in SEO/performance primitives.

---

### DEC-002 — Mandatory Per-Title Rights Register & Safe Integration Boundary
- **Date:** 2026-12-07
- **Status:** `[CONFIRMED — Non-Negotiable Safety Rule]`
- **Context:** Out of 29 working shortlist titles, 19 are modern copyrighted books and 2 (*Think and Grow Rich*, *How to Win Friends*) fail dual US+India public-domain clearance. Only 8 shortlist titles (+4 backup PD candidates) are preliminary Channel A public-domain candidates pending exact edition verification.
- **Decision:** Every book record in `src/data/books.ts` MUST store explicit rights metadata (`status: "draft" | "rights_review" | "approved" | "blocked"`, `territories`, `rights_basis`, `edition`, `publication_year`, `licence_evidence`, `cover_rights`, `marketing_excerpt_rights`). A pure guard (`src/lib/rights-guard.ts`) MUST ensure zero downloadable file paths, purchase fulfillment triggers, or copyrighted excerpts are ever exposed unless `status === "approved"`.
- **Alternatives Considered:** Displaying all 29 titles as ready for immediate paid download (rejected—severe copyright infringement liability across US & India and violates `PROMPT.md` Rule 6).
- **Consequences:** Until the owner supplies verified clearance records and payment credentials, `/bundle` and `/library` present transparent catalog status messaging and a clearly disabled checkout / optional waitlist boundary—never fake checkout success.

---

### DEC-003 — Dual-Jurisdiction Copyright Screening (US + India)
- **Date:** 2026-12-07
- **Status:** `[CONFIRMED — Legal Risk Control]`
- **Context:** Seller operates from **India** (Indian Copyright Act Section 22: author lifetime + 60 years -> died ≤1965 in 2026) and sells to the **United States** (pre-Jan 1, 1931 works or unrenewed pre-1964 works).
- **Decision:** Require **both** US and India clearance before marking any Channel A title `approved`. Explicitly flag *Think and Grow Rich* (1937, Napoleon Hill d. 1970 -> copyrighted in India until Jan 1, 2032) and *How to Win Friends* (1936, renewed -> copyrighted in US until Jan 1, 2032) as `blocked` for cross-border bundling unless formal licenses or legal counsel sign-off are obtained. For ancient works (*Meditations*, *Enchiridion*, *Practice of the Presence of God*), strictly lock editions to pre-1931 translations whose translators died ≤1965 (e.g., George Long, Elizabeth Carter, 1895 Revell edition).
- **Alternatives Considered:** Relying on US-only or India-only checks (rejected—exposes operator or storefront to takedowns in the other jurisdiction).
- **Consequences:** Prevents cross-border DMCA/copyright strikes and grounds the owner's Phase 0 sourcing plan on verified Channel A classics + Channel B indie-author rev-share.

---

### DEC-004 — Payment Gateway & Orchestration Strategy (Updated for Owner Input: 180 Pay)
- **Date:** 2026-12-07 (Updated after Phase 0 Gate)
- **Status:** `[CONFIRMED ARCHITECTURE — Verify 180 Core Underlying Stripe/Razorpay Settlement & Tax Handling]`
- **Context:** Live December 2026 research confirmed Lemon Squeezy is shutting down (March 31, 2027) and Paddle targets software/SaaS. Following Phase 0 review, the business owner selected **180 Pay** (`https://developer.180core.cloud/docs?section=overview`) as the payment integration layer. Inspection of `180 Core` documentation shows 180 Pay creates server-authenticated checkout sessions (`POST https://api.180core.cloud/api/v1/checkout/sessions`), renders a bottom-sheet/button SDK (`https://pay.vaishora.com/sdk/v1/180-core-sdk.min.js`), verifies payment status via `GET /api/v1/checkout/sessions/:id/status` and HMAC SHA-256 `X-180-Signature` webhooks, and routes Domestic INR via **Razorpay** and Global USD via **Stripe** (with Dynamic PPP across 135+ currencies).
- **Decision:** Integrate **180 Pay** strictly via server-side Next.js Route Handlers (`/api/checkout/session`, `/api/webhooks/180`) using private environment variables (`ONE_EIGHTY_CLIENT_ID`, `ONE_EIGHTY_CLIENT_SECRET`, `ONE_EIGHTY_WEBHOOK_SECRET` — **never** committed to source or exposed client-side). Because **180 Pay is an orchestration layer over the owner's connected Stripe/Razorpay accounts (not a standalone Merchant of Record like Gumroad/Dodo)**, retain a pre-launch/rights-safe checkout boundary until the owner verifies (1) USD Stripe settlement to India, (2) US state sales tax compliance, (3) credential rotation after chat sharing, and (4) `status === "approved"` catalog readiness.
- **Alternatives Considered:** Gumroad or Payhip + PayPal Business (retained as zero-code MoR fallback options if underlying Stripe India cross-border approval is pending).
- **Consequences:** Requires SSR/API-capable hosting (**Cloudflare Workers via OpenNext/vinext** or **Vercel Hobby**, both ₹0 free tier) rather than static-only `output: "export"`.

---

### DEC-009 — Form Submissions & Lead Capture Architecture (180 Traffic Director + Gmail Compose)
- **Date:** 2026-12-07
- **Status:** `[CONFIRMED INTEGRATION — Schema Alignment & Consent Required]`
- **Context:** Following Phase 0, the owner requested routing all form submissions into **180 Traffic Director** (`s5nzh2c2zy` -> `POST https://api.180trafficdirector.pro/api/public/forms/s5nzh2c2zy/submit`, REST submissions `GET .../submissions` with `X-API-Key`). Live inspection of `https://www.180trafficdirector.pro/form-embed.js` returned HTTP `404`, while `/f/s5nzh2c2zy?embed=true` and `GET /api/public/forms/s5nzh2c2zy` returned `200`. Crucially, form `s5nzh2c2zy` currently uses B2B agency fields (`Full Name` required, `Work Email` required, **`Phone Number` required ≥10 digits**, `Company Name`, `Estimated Budget ($)`, `Project Details / Inquiry`) rather than consumer bookstore contact/waitlist fields. Meanwhile, `PROMPT.md` Section 8 requires `/contact` to support automatic Gmail Web Compose with `mailto:` and clipboard copy fallbacks without silently claiming background email delivery.
- **Decision:** Build native, WCAG 2.2 AA accessible Next.js forms styled in the brand design system that submit server-side via `/api/leads` -> `https://api.180trafficdirector.pro/api/public/forms/s5nzh2c2zy/submit` (keeping the form REST API key server-side only, never using the broken `form-embed.js`). On `/contact`, disclose lead submission clearly in the privacy notice AND provide the automatic Gmail Web Compose trigger (`https://mail.google.com/mail/?view=cm...`) + `mailto:` + clipboard copy fallback once the owner confirms `NEXT_PUBLIC_SUPPORT_EMAIL`. Flag the `s5nzh2c2zy` field schema mismatch (`Phone Number` required, B2B labels) so the owner updates the form schema in 180 Traffic Director before Phase 4 live wiring.
- **Alternatives Considered:** Raw third-party `<iframe>` embed (`form-embed.js` is 404, and an iframe breaks visual typography/WCAG parity and blocks Gmail compose orchestration).
- **Consequences:** Seamless brand UI, full accessibility, server-side secret protection, and unified lead capture.

---

### DEC-010 — Server-Gated Google Drive Delivery & Mandatory Rights Lock
- **Date:** 2026-12-07
- **Status:** `[CONFIRMED ARCHITECTURE — Blocked on Verified Drive URL & Rights Approval]`
- **Context:** The owner plans to fulfill purchased bundles via a Google Drive folder link containing the ebooks. Under `PROMPT.md` Rule 6 & `DATA.md` §1, the site must NEVER expose a download URL for unlicensed copyrighted works or leak paid delivery links publicly.
- **Decision:** Store the Google Drive delivery URL strictly in a private server environment variable (`APPROVED_LIBRARY_DELIVERY_URL`, never hardcoded in client bundles or public routes). Expose access ONLY on `/checkout/success` via a server-verified `/api/delivery` endpoint after BOTH: (1) verified `180 Pay` paid session settlement (`GET /api/v1/checkout/sessions/:id/status` or verified webhook record), AND (2) `rights-guard.ts` confirming `approved` catalog state (`allowDigitalFulfillment === true`). Warn the owner that a single shared Drive URL can be forwarded externally and MUST contain ONLY dual-jurisdiction cleared (`approved`) editions + original brand guides.
- **Alternatives Considered:** Publicly linking Google Drive or redirecting directly client-side without session verification (rejected—trivially bypassable and high piracy/copyright risk).
- **Consequences:** Protects paid intellectual property and enforces strict copyright safety before fulfillment.

---

### DEC-005 — Lean ₹5,000 Budget Guard & Organic-First Ad Validation
- **Date:** 2026-12-07
- **Status:** `[CONFIRMED]`
- **Context:** With Dec 2026 FX at ~₹92.85/USD, ₹5,000 equals ~$53.85 USD. Live `.com` domain registration ($11.08–$11.17 at Porkbun/Cloudflare) costs ~₹1,028–₹1,050 (slightly above ₹900), while 2026 US Meta Ads cold CPA averages $25–$45 against a ~$9.50–$12.65 unit margin at $14.99.
- **Decision:** Keep hosting and creative tooling at ₹0, defer custom `.com` purchase until brand/trademark and checkout tests pass (reallocate ~₹150 from contingency if purchased), and hold back the ₹1,500 Meta Ads reserve until organic validation and AOV economics (e.g., $19.99 workbook tier or free roadmap lead funnel) are verified.
- **Alternatives Considered:** Immediately launching Meta Ads on a $9.99–$14.99 cold-traffic offer (rejected—high probability of exhausting ₹1,500 with negative contribution margin).
- **Consequences:** Preserves capital and avoids premature ad burn.

---

### DEC-006 — Contact Form Gmail Web Compose Flow + Resilience Fallbacks
- **Date:** 2026-12-07
- **Status:** `[CONFIRMED — Awaiting Owner Support Email]`
- **Context:** Owner requires a client-side contact form that validates input and automatically opens a prefilled Gmail compose draft, without backend email infrastructure or paid SaaS APIs.
- **Decision:** Implement pure URL builders in `src/lib/gmail.ts` pulling the recipient strictly from `siteConfig.supportEmail` (`NEXT_PUBLIC_SUPPORT_EMAIL`). Upon valid client-side submit, open `https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...` via `window.open(..., "_blank", "noopener,noreferrer")`, display honest confirmation explaining the user must click **Send** inside Gmail, and always render an accessible fallback box (`Open in Gmail`, `mailto:` link, and one-click `Copy Message to Clipboard`). Until the owner provides the real email, guard the action cleanly without guessing an email address.
- **Alternatives Considered:** Claiming the site sent an email in the background, or guessing a `support@` address (both strictly forbidden by `PROMPT.md`).
- **Consequences:** Zero backend cost, zero silent data loss when popups are blocked or on mobile email apps, and 100% honest UX.

---

### DEC-007 — Original Editorial Visuals & Zero-Fabrication Policy
- **Date:** 2026-12-07
- **Status:** `[CONFIRMED]`
- **Context:** Zero workspace images exist, and modern publisher covers/excerpts cannot be scraped or mimicked.
- **Decision:** Craft 100% original editorial visuals (typographic specimen cards, custom geometric shelf illustrations, curriculum diagrams, responsive device-frame UI previews) grounded in the Forest Green / Warm Ivory / Muted Gold / Charcoal palette. Zero fake testimonials, zero fake star ratings/schema, zero invented founder bios, zero fake countdowns, and zero "banned book" claims.
- **Alternatives Considered:** Stock-photo clichés or AI-generated mock covers resembling commercial bestsellers (rejected—brand dilution & trademark/trade-dress risk).
- **Consequences:** High editorial authority, zero IP risk, and instantaneous SVG/CSS rendering for top Core Web Vitals.

---

### DEC-008 — SEO Schema Strategy & Google 2026 Policy Alignment
- **Date:** 2026-12-07
- **Status:** `[ACCEPTED FOR PHASE 1 SEO BLUEPRINT]`
- **Context:** Google retired `FAQPage` SERP rich results on May 7, 2026. Meanwhile, `Product` / `Offer` markup requires exact price/availability parity with rendered content and no fabricated ratings.
- **Decision:** Use semantic `<details>` / structured FAQ sections for users and AI parsing without expecting FAQ SERP rich results. Implement clean `Organization`, `WebSite`, `CollectionPage`, and `BreadcrumbList` JSON-LD across core pages, and emit `Product` / `Offer` JSON-LD ONLY once the owner confirms live pricing and availability.
- **Alternatives Considered:** Adding speculative `AggregateRating` or `Product` offers for unconfirmed prices (rejected—risks Google manual spam actions and violates `PROMPT.md`).
- **Consequences:** Clean Search Console validation and honest structured data.
