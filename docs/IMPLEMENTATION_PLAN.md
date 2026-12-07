# IMPLEMENTATION_PLAN.md — Master Phased Build Roadmap
## Project: The Better You Library

> **Operating Rule:** Work sequentially from Phase 0 → Phase 6. Stop after each phase, deliver the Mandatory Phase Completion Report, and obtain explicit written user approval before starting the next phase.

---

## Phase Status Overview

| Phase | Name | Status | Gate Approver |
|---|---|---|---|
| **Phase 0** | Discovery, Skill Acquisition, Visual Audit & Deep Research | **COMPLETED (2026-12-07)** — Approved / Updated w/ 180 Pay & Lead API inputs | Owner |
| **Phase 1** | Product Specs, Design System (`DESIGN.md` → `UI_UX.md`), Architecture & SEO Blueprint | **COMPLETED (2026-12-07)** — Pending Owner Approval for Phase 2 | Owner |
| **Phase 2** | Project Foundation, Design System Tokens, Typed Catalog & Core Responsive Shell | **COMPLETED (2026-12-07)** — Verified; Pending Owner Approval for Phase 3 | Owner |
| **Phase 3** | End-to-End Pages, Content, Editorial Visuals & Technical SEO | **COMPLETED (2026-12-07)** — Verified; Pending Owner Approval for Phase 4 | Owner |
| **Phase 4** | Contact Gmail Auto-Open Flow, Checkout/Waitlist Boundary & Interactive Tests | **COMPLETED (2026-12-07)** — Verified; Pending Owner Approval for Phase 5 | Owner |
| **Phase 5** | Comprehensive Multi-Device Browser QA, Accessibility & SEO Audit | **COMPLETED (2026-12-07)** — Verified (`QA_REPORT.md`); Pending Owner Approval for Phase 6 | Owner |
| **Phase 6** | Production Release Prep, `.env.example`, `README.md` & Owner Handover | **COMPLETED (2026-12-07)** — Verified Complete; Awaiting Owner Launch Inputs | Owner |

---

## Phase 0 — Discovery, Skill Acquisition, Visual Audit & Deep Research
- [x] Read `PROMPT.md`, `DATA.md`, `data.txt`, and `business data.txt` completely.
- [x] Inspect workspace for existing code, config, and image/logo files (confirmed empty repo; 0 images).
- [x] Acquire & read relevant skills (`modern-web-guidance` 15 guides, `web-design-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-view-transitions`, `a11y-debugging`, `debug-optimize-lcp`, `web-perf`, `chrome-devtools`, `frameworks-on-cloudflare`, `nextjs-on-cloudflare`). Document TLS restriction for non-cached `git clone` skills.
- [x] Research live 2026 India->US USD payment processors, MoR US sales tax handling, USD/INR FX, ₹5,000 budget feasibility, unit economics, and 2026 Meta Ads CPA benchmarks.
- [x] Conduct dual-jurisdiction (US + India Section 22) copyright & public-domain audit across all 29 titles + 4 PD backup candidates.
- [x] Research US buyer search intent, competitor SERP/app landscape, and Google Search Central 2026 structured data updates.
- [x] Author `docs/RESEARCH.md`, `docs/DECISIONS.md`, and `docs/IMPLEMENTATION_PLAN.md`.
- [ ] **Exit Gate:** Present Phase 0 Completion Report + `[MISSING_OWNER_INPUT]` list and receive explicit approval to start Phase 1.

---

## Phase 1 — Product Specs, Design System (`DESIGN.md` → `UI_UX.md`), Architecture & SEO Plan
**Dependencies:** Owner approval of Phase 0 (approved December 7, 2026 with `180 Pay`, `180 Traffic Director s5nzh2c2zy`, and Drive delivery architectural notes).
- [x] Author `docs/PRODUCT_REQUIREMENTS.md` (personas, user stories, functional & non-functional requirements, rights-gating rules, explicit exclusions, acceptance criteria).
- [x] Author `docs/ARCHITECTURE.md` (Next.js 16 App Router + TypeScript + Tailwind CSS v4 stack architecture, SSG + Route Handlers for 180 Pay / webhooks / Drive delivery / 180 Traffic Director lead sync, typed data contracts, centralized `siteConfig`, rights-gate isolation, security/CSP/privacy guardrails).
- [x] Author `docs/DESIGN.md` (Forest Green, Warm Ivory, Muted Gold / `#7A5923` accessible gold ink, Charcoal palette + mathematically verified **WCAG 2.2 AA Contrast Matrix**, typography, spacing, layout rules, reduced-motion rules, bespoke editorial art rules, anti-patterns).
- [x] Author `docs/UI_UX.md` strictly governed under `docs/DESIGN.md` (IA & sitemap, end-to-end user flows, section-by-section wireframes for all pages including `/checkout/success`, **Adaptive Multi-Device UX Matrix** across Mobile `320–430px`, Tablet `768–1024px`, Laptop `1280–1440px`, Wide PC `1600–2560px+`, and full component/form/error/popup-blocked states).
- [x] Author `docs/DESIGN_TOKENS.md` (1:1 CSS custom properties `--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`, `--z-*`, `--transition-*` mapped directly from `DESIGN.md`).
- [x] Author `docs/SEO_STRATEGY.md` (route titles, meta descriptions, canonical URLs, single-`<h1>` hierarchy, OG/Twitter tags, `robots.txt`, `sitemap.xml`, 2026-aligned JSON-LD schemas, internal linking map, Core Web Vitals budgets).
- [ ] **Exit Gate:** Present design direction, wireframes, tech stack summary, and remaining critical blockers (180 Pay Stripe USD/tax verification, credential rotation, Google Drive URL & rights approval, `s5nzh2c2zy` schema alignment, and support email); await explicit approval for Phase 2.

---

## Phase 2 — Project Foundation, Design System Tokens & Core Shell
**Dependencies:** Approved Phase 1 documents (`DESIGN.md`, `UI_UX.md`, `DESIGN_TOKENS.md`, `ARCHITECTURE.md`).
- [x] Initialize Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + ESLint (`eslint-config-next` native flat config) + Vitest + React Testing Library + Playwright.
- [x] Implement `src/styles/tokens.css` (1:1 parity with `docs/DESIGN_TOKENS.md`) and `src/styles/globals.css` (fluid typography, `:focus-visible` outlines, `prefers-reduced-motion`, container queries, `scroll-padding-top`, `forced-colors` support), paired with self-hosted `@fontsource-variable` `.woff2` fonts in `src/fonts/` via `next/font/local`.
- [x] Configure `src/config/site.ts` (centralized brand constants, nav items, `NEXT_PUBLIC_SUPPORT_EMAIL` non-production `[MISSING_OWNER_INPUT]` guard, policy routes).
- [x] Implement `src/types/library.ts`, `src/data/books.ts` (all 29 shortlist titles + 4 PD backup candidates with strict rights metadata), `src/data/categories.ts`, `src/data/packages.ts`, `src/data/faqs.ts`, and `src/lib/rights-guard.ts`.
- [x] Build accessible UI primitives (`Button`/`ButtonLink`, `Badge`, `Card`, `Accordion`, `Input`, `Select`, `Textarea`, `Alert` with live-region roles) and responsive shell (`SkipToContent`, `Header`, accessible `<dialog>` `MobileDrawer`, `Footer`, `Container`, `SectionWrapper`, `BrandSeal`, `NavLinks`, `Breadcrumbs`).
- [x] Write foundation unit & integration tests (`tests/unit/rights-guard.test.ts`, `tests/unit/catalog.test.ts`, `tests/integration/shell-primitives.test.tsx`) and verify `npm run lint`, `npm run type-check`, `npm run test` (15/15 passing), and `npm run build`.
- [x] **Exit Gate:** Report Phase 2 verification output and request approval for Phase 3.

---

## Phase 3 — End-to-End Pages, Content & Technical SEO
**Dependencies:** Approved Phase 2 foundation.
- [x] Build bespoke original editorial visuals (`CuratedBookSpecimen`, `HeroDeviceShowcase`, `CurriculumMatrixVisual`, `GuideSampleSpecimen`) with zero scraped/fake publisher covers.
- [x] Implement Home (`/`) with all 11 planned editorial sections adhering strictly to `docs/DESIGN.md` and `docs/UI_UX.md`.
- [x] Implement Library Explorer (`/library`) with WAI-ARIA `tablist` collection tabs, 6-category pill filters, accessible `role="search"` input, URL-synced filter state, and transparent `RightsBadge` per title.
- [x] Implement Bundle Detail (`/bundle`), About (`/about`), FAQ (`/faq`), Pre-Phase-4 Contact placeholder (`/contact`), branded `404` (`not-found.tsx`), and Draft Legal pages (`/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/copyright`) clearly flagging `[MISSING_OWNER_INPUT]` placeholders.
- [x] Implement `src/lib/seo.ts`, per-route `Metadata`, Open Graph image (`opengraph-image.tsx`), favicon (`icon.svg`), `src/app/sitemap.ts`, `src/app/robots.ts`, and eligible JSON-LD structured data (`Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList`, conditional `Product`/`Offer`).
- [x] Run `lint`, `type-check`, unit/component tests (26/26 passing), and `build` (17/17 static routes).
- [x] **Exit Gate:** Report Phase 3 deliverables and test results; request approval for Phase 4.

---

## Phase 4 — Contact Gmail Auto-Open Flow, Checkout Boundary & Interactive Tests
**Dependencies:** Approved Phase 3 pages.
- [x] Implement `src/lib/gmail.ts` (pure RFC-safe Gmail Web Compose URL builder + `mailto:` URL builder) and `src/lib/validation.ts`.
- [x] Implement `/contact` and reusable `ContactForm` (`ContactFormFromParams` wrapper) featuring accessible `:user-invalid` + synced `aria-invalid` + dynamic `aria-describedby` + polite `aria-live` error announcer, synchronous `window.open(gmailUrl, "_blank", "noopener,noreferrer")`, honest confirmation notice, immediate fallback card (`Open in Gmail`, `Open Default Email App`, `Copy Message to Clipboard`), and `[MISSING_OWNER_INPUT]` guard.
- [x] Implement server-only `src/lib/traffic-director.ts` (`/api/leads` mapping live `s5nzh2c2zy` form schema dynamically without inventing phone digits) and `src/lib/one-eighty-pay.ts` + fail-closed `/api/checkout/session`, `/api/webhooks/180` (`timingSafeEqual` HMAC verification), `/api/delivery`, `CheckoutBoundaryPanel`, and `/checkout/success` (`noindex, nofollow`).
- [x] Write comprehensive Vitest unit & integration tests covering Gmail URL encoding, validation, server CRM/180 Pay/HMAC/delivery boundaries, popup-blocked fallbacks, clipboard copy action, and mobile drawer/tabs/filters (38/38 tests passing).
- [x] Run full unit/integration test suite, `lint`, `type-check`, and `build`.
- [x] **Exit Gate:** Report Phase 4 results and request approval for Phase 5.

---

## Phase 5 — Comprehensive QA, Multi-Device Browser Testing, SEO & Accessibility Audit
**Dependencies:** Approved Phase 4 implementation.
- [x] Run full static verification (`lint`, `type-check`, `vitest`, production `build`).
- [x] Execute Playwright E2E + visual verification across all 8 required widths: **`320px`, `375px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`**:
  - Zero horizontal overflow (`scrollWidth <= innerWidth`)
  - Zero console errors, zero uncaught page errors, zero unexpected 4xx/5xx responses
  - Keyboard-only navigation & visible focus indicator checks (`SkipToContent`, `<dialog>` drawer Esc dismiss, `tablist`)
  - Verified `/contact` validation focus trap + clipboard recovery, `/bundle` fail-closed boundary, and zero exposed unapproved downloads
- [x] Run automated accessibility (`@axe-core/playwright` across 16 mobile/desktop scans -> `0` violations) and real Chromium Performance API Web Vitals checks (`CLS = 0` on `/` & `/library`); verify rendered HTML `<title>`, `<meta>`, canonicals, `og:image`, JSON-LD, `/sitemap.xml`, `/robots.txt`, and `404` page.
- [x] Fix discovered defects (`@layer base` CSS cascade contrast, `320px` grid `min-w-0` + keyboard-focusable scroll regions, `library` server `searchParams` eliminating `0.28` CLS, explicit `og:image`) and re-run all checks cleanly.
- [x] Record exact commands, real outputs, and screenshot paths in `docs/QA_REPORT.md`.
- [x] **Exit Gate:** Present `docs/QA_REPORT.md` and request approval for Phase 6.

---

## Phase 6 — Production Release Preparation & Owner Handover
**Dependencies:** Approved Phase 5 QA sign-off.
- [x] Audit `.env.example`, `.gitignore`, and workspace files; confirm zero hardcoded secrets/PII (`ZERO_SECRET_MATCHES`) and verify final clean `npm run build` and test runs.
- [x] Author complete `README.md` (local dev, environment variables, testing commands, rights-ledger approval workflow, Cloudflare Workers / Vercel deployment steps).
- [x] Deliver actionable **Owner Launch Checklist** (confirming support email, rotating credentials into encrypted env/secrets, updating `s5nzh2c2zy` schema, completing US + India rights approvals in `src/data/books.ts`, confirming 180 Pay USD Stripe/tax readiness, supplying cleared `APPROVED_LIBRARY_DELIVERY_URL`, and optional domain purchase).
- [x] **Compliance Hold:** Zero live deployment executed and ₹0 spent without explicit owner instruction.

---

## Phase 7 — Three-Bundle INR (`₹499` / `₹999` / `₹1,499`), Generated Art & Book Detail Sheet Upgrade — **COMPLETED (2026-12-07)**
**Compliance Rules Retained:** Zero scraped commercial covers (bespoke generated bundle art + typographic archival cards only), non-"Banned" accurate editorial tags (`Hidden Shelf • Deep Psychology` / `Top Self-Help`), zero fabricated page counts/Hindi translations, and fail-closed `rights-guard` protection on live downloads.
- [x] Generate bespoke editorial artwork (`public/images/bundle-iconic-15.jpg`, `bundle-hidden-shelf.png`, `bundle-complete-29.png`).
- [x] Refactor catalog presentation & badges (`Top Self-Help • Iconic 15`, `Hidden Shelf • Deep Psychology`, `Classic Public-Domain Candidate`), adding `supportedLanguages: ["English", "Hindi"]` metadata slot and non-fabricated `pageCountLabel` (`pagesVerified`).
- [x] Configure 3 structured INR bundle SKUs (`₹499` for 15 Books, `₹999` for 14 Books, `₹1,499` for All 29 Books) with dedicated clickable `/bundle/[slug]` pages listing exact included titles, language options, page status, and checkout intake.
- [x] Build accessible interactive `<dialog>` **Book Detail Bottom Sheet** on card click (overview, themes, page count status, interactive `English` / `Hindi` language toggle, and bundle links).
- [x] Upgrade checkout intake (`Full Name`, `Phone Number`, `Email`, `Preferred Language`) forwarding selected bundle + language into `/api/checkout/session` (`180 Pay`) and `/api/leads` -> `/checkout/success` Thank You + delivery/email automation confirmation page.
- [x] Update & run full Vitest suite (`41/41` passing), `lint`, `type-check`, `next build`, and Playwright multi-device E2E (`7/7` passing across 8 viewports and 22 Axe scans).
