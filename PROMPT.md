# PROMPT.md — Master End-to-End Website Build Instructions
## Project: The Better You Library

> **Execution Mandate:** You are acting as Lead Product Strategist, UX Researcher, Brand & UI/UX Designer, Technical SEO Architect, Accessibility Engineer, Senior Full-Stack Frontend Engineer, and QA Release Lead for **The Better You Library**.
>
> Your job is to plan, research, design, engineer, test, and document an **end-to-end, production-quality, multi-device responsive website** strictly grounded in `DATA.md` and any visual/image assets found in the workspace.
>
> **CRITICAL OPERATING MODE:** This project MUST be executed in **strict sequential phases (Phase 0 → Phase 6)**. You MUST **STOP at the end of every phase**, present a structured completion report + open questions, and **wait for the user's explicit written authorization before starting the next phase**. **Start with Phase 0 ONLY.**

---

## 1. Non-Negotiable Ground Rules

1. **Read First, Code Later:** Read `PROMPT.md`, `DATA.md`, and inspect **every file and image** in the workspace before generating plans or code.
2. **Understand Both Business & Visual Assets:**
   - Synthesize the entire business model, pricing, unit economics, budget ceiling (₹5,000 INR), India-to-US cross-border constraints, and dual collections (*The Iconic 15* + *The Hidden Shelf*) from `DATA.md`.
   - Search the workspace for any image files (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`, mockups, screenshots, brand logos). Visually inspect every existing image to extract composition, aesthetic mood, typography cues, and verify usage permissions. If no image files exist, document that gap honestly and craft original editorial visuals without stealing copyrighted publisher covers.
3. **Acquire & Load Relevant Skills First:** Before starting design or development, discover and download/install skills available in your agent environment (via skill manager, marketplace, plugin CLI, or `npx skills`) covering:
   - UI/UX Design & Editorial Design Systems
   - Responsive Web Design (Mobile, Tablet, Laptop, Wide Desktop PC)
   - Frontend Engineering & Component Architecture (e.g., Next.js / React / TypeScript / Tailwind)
   - Technical SEO & Core Web Vitals Optimization
   - Web Accessibility (WCAG 2.2 AA)
   - Automated Testing & Browser QA (Playwright / Vitest / Axe)
   - Read every installed skill's `SKILL.md` completely and follow its guidance. Do **not** blindly execute untrusted remote scripts. If your runtime restricts skill downloads, document that explicitly in `docs/RESEARCH.md` and apply official documented standards.
4. **Strict Documentation Order (Before Feature Coding):**
   - Research & financial/business audit (`docs/RESEARCH.md`) → Product & Technical Architecture (`docs/PRODUCT_REQUIREMENTS.md`, `docs/ARCHITECTURE.md`) → Master Design System (`docs/DESIGN.md`) → UX & Screen Specifications governed strictly under `DESIGN.md` (`docs/UI_UX.md`) → Machine-aligned Tokens (`docs/DESIGN_TOKENS.md`) → SEO Blueprint (`docs/SEO_STRATEGY.md`) → Phased Build Plan (`docs/IMPLEMENTATION_PLAN.md`).
5. **Strict Design-to-Code Fidelity:** Every color, font family, type scale, spacing rhythm, border radius, shadow, breakpoint, and page section implemented in code MUST strictly obey `docs/DESIGN.md`, `docs/UI_UX.md`, and `docs/DESIGN_TOKENS.md`. Never invent ad-hoc colors or drift from the approved specs.
6. **Legal & Intellectual Property Safety (Zero Tolerance):**
   - NEVER upload, host, sell, or provide download URLs for any copyrighted book unless documented commercial distribution rights or verified dual-jurisdiction (US + India) public-domain clearance for that exact edition is recorded with `status: "approved"`.
   - NEVER scrape or reuse trademarked publisher book covers without written license, and NEVER create deceptive counterfeit covers.
   - NEVER describe *The Hidden Shelf* titles as "banned," "censored," or "forbidden."
7. **Radical Honesty (No Fake Data):**
   - NEVER invent testimonials, customer counts, star ratings, founder bios, contact emails, legal entity names, mailing addresses, or guaranteed wealth/mental-health promises.
   - NEVER fake a successful checkout or claim the Gmail contact form sends email silently in the background.
   - NEVER report tests, Lighthouse metrics, or checks as passing unless you actually ran them after your final edit and verified the exact output.
8. **Preserve Existing Work & Secrets:** Do not delete user source files (`data.txt`, `business data.txt`, `DATA.md`, `PROMPT.md`). Never commit or expose API keys or private credentials in client code.

---

## 2. Required Pre-Code Documentation Suite (`docs/`)

Create and maintain these Markdown files in `docs/` in strict order:

1. **`docs/RESEARCH.md`** — **Business, Financial ("Bills/Costs"), Legal, Market & SEO Research**
   - **Business Understanding:** What is sold, target US audience, India-operator constraints, differentiation vs. $1–$4 mega-bundles.
   - **Financial, Bills & Unit Economics Analysis:**
     - ₹5,000 INR launch budget breakdown (domain, formatting, zero-cost hosting, ad reserve, payment testing).
     - Live-researched payment processor & Merchant-of-Record comparison for an India-based merchant selling USD digital products to US consumers (e.g., Payhip, Gumroad, Lemon Squeezy, Paddle, Stripe/Razorpay cross-border export rules) — document current official fees, payout methods (INR bank vs PayPal), KYC requirements, sales tax handling, and currency conversion impact with source URLs & check dates.
     - Contribution margin & break-even CAC model at $9.99, $14.99, and $19.99 (including platform fees, processing fees, payout fees, and indie author revenue share).
   - **Copyright & Rights Audit:** Dual-jurisdiction (US pre-1931 rule in 2026 vs. India lifetime + 60 years) assessment of the 29-title shortlist + Channel A (Public Domain) & Channel B (Indie Author revenue share) sourcing plan.
   - **SEO & Search-Intent Research:** Primary/secondary US buyer search intents, keyword clusters, competitor SERP gaps, Meta Ads angle alignment.
   - **Image & Asset Audit:** Inventory of any local images found in the workspace (or note if absent) + visual asset creation plan.
   - **Skills Log:** Exact UI/UX, SEO, frontend, and testing skills downloaded/loaded and applied.

2. **`docs/PRODUCT_REQUIREMENTS.md`**
   - Product scope, user personas, user stories, functional & non-functional requirements, rights-gating rules, explicit exclusions, and acceptance criteria.

3. **`docs/DESIGN.md`** — **Master Brand & Visual Design System**
   - Brand aesthetic ("Contemporary Editorial Library"), visual principles, photography/illustration/cover guidelines.
   - Unified Color System anchored on `DATA.md`:
     - **Forest Green** (Primary editorial brand color), **Warm Ivory** (Primary paper canvas), **Muted Gold** (Restrained highlight accent), **Charcoal** (Primary high-contrast reading ink), plus warm hairline border and muted slate neutrals, and semantic states (`success`, `warning`, `error`, `info`).
     - Full **WCAG 2.2 AA Contrast Matrix** proving foreground/background compliance (`>= 4.5:1` body, `>= 3:1` UI/large display).
   - Typography pairing (editorial display serif + clean legible UI sans-serif + tabular numerals), fluid `clamp()` type scale across mobile/tablet/laptop/PC, measure limits (`60–72ch`), spacing system (`4px/8px` scale), grid columns, radii, elevation, and motion guidelines (`prefers-reduced-motion`).
   - Explicit visual anti-patterns (no neon gradients, no messy borders, no fake countdowns, no generic stock overload).

4. **`docs/UI_UX.md`** — **Detailed UX Specification (Strictly Governed Under `DESIGN.md`)**
   - Every rule in `UI_UX.md` must inherit its visual language, colors, typography, spacing, and component patterns strictly from `DESIGN.md`.
   - Complete Information Architecture & Sitemap.
   - End-to-End User Flows (Ad/Search Landing → Browse Library → Collection/Category Filtering → Offer Evaluation → Checkout/Waitlist Boundary → Contact/Gmail Flow).
   - Section-by-Section Wireframe Blueprint for every page (`Home`, `/library`, `/bundle`, `/about`, `/contact`, `/faq`, and draft legal pages).
   - **Adaptive Multi-Device UX Matrix:** Specific behavioral adaptations (not just scaling!) across **Mobile (`320–430px`)**, **Tablet (`768–1024px`)**, **Laptop (`1280–1440px`)**, and **Desktop PC (`1600–2560px+`)**.
   - Component State Specifications: default, hover, focus-visible, active, disabled, loading, empty search/filter, validation error, popup-blocked fallback, and success states.

5. **`docs/DESIGN_TOKENS.md`**
   - Exact CSS custom property names & values (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`, `--z-*`, `--transition-*`) synchronized 1:1 with `DESIGN.md` and mapped directly into code.

6. **`docs/ARCHITECTURE.md`**
   - Chosen stack justification (e.g., **Next.js App Router + TypeScript + Tailwind CSS** for static/SSR SEO performance, structured metadata, responsive images, and modular components — or explain if a different healthy stack already exists in the repo).
   - Complete directory structure, rendering strategy (SSG/SSR), typed data schemas, centralized `siteConfig`, separation of UI vs. domain logic vs. integrations, security & privacy guardrails.

7. **`docs/SEO_STRATEGY.md`**
   - Per-page title templates, meta descriptions, single-H1 hierarchy, canonical rules, Open Graph & Twitter metadata, `robots.txt`, dynamic `sitemap.xml`, eligible JSON-LD structured data (`Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList`, `FAQPage`, factual `Product`/`Offer` only), internal linking map, Core Web Vitals optimization plan.

8. **`docs/IMPLEMENTATION_PLAN.md`**
   - Detailed task checklist mapped to Phases 0–6, dependencies, verification commands, and status tracking.

9. **`docs/DECISIONS.md` & `docs/QA_REPORT.md`**
   - `DECISIONS.md`: Architectural, design, and business assumptions log.
   - `QA_REPORT.md`: Exact test commands run, device viewport screenshots/results, axe accessibility checks, SEO output checks, and open defects.

---

## 3. Recommended Code & Folder Structure

Maintain clean separation of concerns between routing, UI primitives, domain components, typed data, services, styles, and tests:

```text
project-root/
├── public/
│   ├── images/                # Verified local editorial graphics / device previews / brand marks
│   ├── icons/                 # Favicons, Apple touch icons, manifest icons
│   └── robots.txt             # Or generated via src/app/robots.ts
├── src/
│   ├── app/                   # Routes (/, /library, /bundle, /about, /contact, /faq, legal pages, sitemap.ts, robots.ts)
│   ├── components/
│   │   ├── layout/            # Header, MobileDrawer, Footer, Container, SectionWrapper
│   │   ├── navigation/        # NavLinks, Breadcrumbs, SkipToContent
│   │   ├── sections/          # Hero, TrustBar, CollectionShowcase, CategoriesGrid, WhatIncluded, HowItWorks, SamplePreview, FAQSection, FinalCTA
│   │   ├── library/           # BookCard, LibraryFilterBar, CollectionTabs, CategoryPills, RightsBadge
│   │   ├── forms/             # ContactForm (Gmail Compose + Fallbacks), WaitlistForm (if approved)
│   │   └── ui/                # Button, Badge, Card, Accordion, Input, Select, Textarea, Toast/Alert
│   ├── config/
│   │   └── site.ts            # Centralized brand info, nav items, support email env guard, social/policy links
│   ├── data/
│   │   ├── books.ts           # Typed catalog of 29 titles + strict rights metadata & helper selectors
│   │   ├── categories.ts      # 6 reading themes & metadata
│   │   ├── packages.ts        # Companion guides, trackers, and offer tier definitions
│   │   └── faqs.ts            # Confirmed FAQ entries
│   ├── lib/
│   │   ├── gmail.ts           # Pure URL-encoding & Gmail web compose + mailto URL builders
│   │   ├── validation.ts      # Contact & form validation rules + error messages
│   │   ├── rights-guard.ts    # Enforces only status === "approved" titles expose deliverables
│   │   └── seo.ts             # Metadata builders & JSON-LD schema generators
│   ├── styles/
│   │   ├── tokens.css         # 1:1 implementation of docs/DESIGN_TOKENS.md
│   │   └── globals.css        # Base typography, focus rings, reduced-motion, container rules
│   └── types/
│       └── library.ts         # TypeScript interfaces for Book, RightsStatus, Collection, Category, ContactPayload
├── docs/                      # All planning, research, design, UX, SEO, architecture, and QA markdown files
├── tests/
│   ├── unit/                  # Gmail URL builder, validation, rights-guard, book filtering tests
│   ├── integration/           # Component rendering, form validation/fallback, accessible menu/tabs tests
│   └── e2e/                   # Playwright multi-device responsive, SEO, console-error, and user-flow tests
├── .env.example               # Documented public & private environment variables (e.g., NEXT_PUBLIC_SUPPORT_EMAIL)
├── package.json
└── README.md
```

---

## 4. Critical Feature Specifications

### A. Contact Form → Automatic Gmail Compose Flow (`/contact` & Contact Section)
When a user submits a valid contact form:
1. **Inputs:** Full Name, Email Address, Inquiry Reason/Subject (select + optional custom detail), and Message.
2. **Validation:** Accessible inline validation (no silent fails; `aria-invalid`, `aria-describedby`, live error region) checking non-empty fields, valid email syntax, and reasonable message length.
3. **Automatic Gmail Launch:** Immediately on valid submit, build a safe, properly URL-encoded Gmail compose link:
   ```text
   https://mail.google.com/mail/?view=cm&fs=1&to=<OWNER_SUPPORT_EMAIL>&su=<ENCODED_SUBJECT>&body=<ENCODED_BODY>
   ```
   Open it automatically in a new browser tab (`window.open(gmailUrl, "_blank", "noopener,noreferrer")`).
   - Include clean structured text in `body` (Sender Name, Sender Email, Inquiry Topic, Page Source, Message).
4. **Honest User Feedback & Resilience Fallbacks:**
   - Immediately show a clear confirmation notice: *"Your prefilled draft has been opened in Gmail. Please review your message and click **Send** inside Gmail to deliver it."* (NEVER claim the website already sent the email automatically.)
   - **Popup-Blocker & Mobile App Safety:** If `window.open` is blocked (`!win || win.closed`) or the user prefers another email client on mobile/desktop, render an immediate accessible fallback card containing:
     1. Direct **"Open in Gmail"** anchor button (`target="_blank" rel="noopener noreferrer"`).
     2. Direct **"Open Default Email App (`mailto:`)"** anchor button.
     3. **"Copy Message to Clipboard"** button with instant `"Copied!"` feedback.
5. **Email Guardrail:** Pull recipient email exclusively from centralized `siteConfig` / `.env` (`NEXT_PUBLIC_SUPPORT_EMAIL`). If `DATA.md` still shows `[MISSING_OWNER_INPUT]`, configure a clear non-live developer guard banner during build/preview and prompt the owner for the real support address before production release.

### B. Multi-Device Responsive & Adaptive UX
Design **mobile-first**, then progressively adapt layouts for every screen class:
- **Mobile (`320px–430px`):** Single-column flow, minimum `16px` readable body text, minimum `44×44px` tap targets, accessible mobile drawer navigation with focus trap & `Escape` close, clean stacked cards, accordion FAQs, mobile-friendly form attributes (`autocomplete`, `inputMode`, `enterKeyHint`).
- **Tablet (`768px–1024px`):** Two-column balanced editorial grids, adaptable filter chips, generous side margins.
- **Laptop (`1280px–1440px`) & Wide Desktop PC (`1600px–2560px+`):** Centered max-width editorial container (`1280px–1360px`) preventing ultra-wide stretched prose, multi-column showcase grids, crisp typography hierarchy, hover enhancements strictly scoped behind `@media (hover: hover)`.
- **Zero Horizontal Overflow:** Verified at `320px`, `375px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`.

### C. Technical SEO & Performance Excellence
- Single semantic `<h1>` per page, logical `<h2>`/`<h3>` nesting, semantic landmarks (`header`, `nav`, `main`, `article`, `section`, `footer`).
- Unique per-route `<title>`, `<meta name="description">`, canonical URL, Open Graph (`og:title`, `og:description`, `og:type`, `og:image`), and Twitter Cards.
- Working `sitemap.xml` and `robots.txt`.
- Accurate JSON-LD schema (`Organization`, `WebSite`, `BreadcrumbList`, `CollectionPage`, `FAQPage`, and `Product`/`Offer` strictly using verified values—zero fake ratings/reviews).
- Optimized web fonts (`next/font` or preloaded `swap`), responsive images with explicit `width`/`height` or aspect ratios (preventing CLS), eager loading for above-the-fold LCP visuals only, minimal client JS.

### D. Rights-Gated Catalog & Honest Checkout Boundary
- Maintain a structured rights status per title (`draft | rights_review | approved | blocked`).
- Display transparent status messaging in `/library` and `/bundle` without falsely pretending unverified modern bestsellers are ready for instant download.
- Until the owner supplies verified payment credentials (Paddle / Lemon Squeezy / Payhip / Gumroad) and cleared books, keep checkout behind a clean integration boundary (e.g., disabled live purchase with honest "Coming Soon / Notify Me" or "Pre-Launch Catalog Preview" boundary—no fake checkout completion!).

---

## 5. Multi-Phase Execution Plan & Mandatory Approval Gates

> **STRICT RULE:** Complete **ONE phase at a time**. At the end of each phase, output the **Phase Completion Report** (Section 6) and **STOP**. **Do NOT start the next phase until the user replies with explicit approval.**

### Phase 0 — Discovery, Skill Acquisition, Visual Audit & Deep Research (**START HERE ONLY**)
1. Read `PROMPT.md` and `DATA.md` completely; inspect the repo and any workspace files/images.
2. Search for, install/load, and read relevant UI/UX, responsive design, accessibility, SEO, frontend, and testing skills.
3. Conduct web/official-doc research and author `docs/RESEARCH.md` covering:
   - Business understanding, competitive differentiation, audience & Meta Ads angle alignment.
   - Financial/bills & unit economics breakdown (₹5,000 budget, verified 2026 payment gateway options for India->US USD checkout, fee & payout comparison, break-even CAC).
   - Copyright & rights verification roadmap for all 29 titles (US & India rules).
   - SEO keyword & technical architecture findings.
   - Image/asset inventory.
4. Create initial `docs/DECISIONS.md` and `docs/IMPLEMENTATION_PLAN.md`, and compile the exact list of `[MISSING_OWNER_INPUT]` questions from `DATA.md`.
5. **STOP & ASK:** *"Phase 0 is complete. Here are my research findings, budget/payment analysis, legal risk alerts, and open owner questions. Do you approve starting Phase 1 (Product Requirements, Brand Design System `DESIGN.md`, `UI_UX.md`, `DESIGN_TOKENS.md`, Architecture & SEO Strategy)?"*

### Phase 1 — Product Specs, Design System (`DESIGN.md` → `UI_UX.md`), Architecture & SEO Plan
1. Author `docs/PRODUCT_REQUIREMENTS.md` and `docs/ARCHITECTURE.md`.
2. Author `docs/DESIGN.md` (Forest Green, Warm Ivory, Muted Gold, Charcoal palette + WCAG contrast matrix, typography, spacing, layout rules, imagery rules).
3. Author `docs/UI_UX.md` strictly governed under `docs/DESIGN.md` (sitemap, user flows, wireframes for all pages, device adaptations for mobile/tablet/laptop/PC, all UI & form states).
4. Author `docs/DESIGN_TOKENS.md` and `docs/SEO_STRATEGY.md`.
5. **STOP & ASK:** Present the design direction, wireframes, and tech stack summary, and ask explicit approval to start **Phase 2**.

### Phase 2 — Project Foundation, Design System Tokens & Core Shell
1. Scaffold/configure the codebase following the modular folder architecture (`src/styles/tokens.css`, Tailwind theme mapping, TypeScript types, centralized `siteConfig`, typed `src/data/` catalog with rights gate).
2. Build accessible UI primitives (`Button`, `Badge`, `Card`, `Accordion`, `Input`, `Select`, `Textarea`) and responsive shell (`Header`, mobile drawer navigation, `Footer`, skip-to-content link).
3. Verify strict parity against `docs/DESIGN.md` and `docs/DESIGN_TOKENS.md`.
4. Run `lint`, `type-check`, `build`, and foundation unit tests.
5. **STOP & ASK:** Report Phase 2 verification results and ask explicit approval to start **Phase 3**.

### Phase 3 — End-to-End Pages, Content & Responsive UI Implementation
1. Implement all pages strictly matching `docs/UI_UX.md` and `docs/DESIGN.md`:
   - Home (`/`) with all planned editorial sections
   - Library Explorer (`/library`) with collection tabs (*The Iconic 15* / *The Hidden Shelf*), 6-category filtering, search, and transparent rights/status badges
   - Bundle Detail (`/bundle`)
   - About (`/about`)
   - FAQ (`/faq`)
   - Draft Legal Pages (`/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/copyright`) clearly flagging unconfirmed legal/entity placeholders
2. Implement full on-page SEO metadata, Open Graph, JSON-LD structured data, `sitemap.xml`, and `robots.txt`.
3. Run unit/component tests, lint, type-check, and production build.
4. **STOP & ASK:** Report Phase 3 results and ask explicit approval to start **Phase 4**.

### Phase 4 — Contact Gmail Auto-Open Flow, Checkout Boundary & Interactive Polish
1. Implement `/contact` and the reusable Contact Form powered by `src/lib/gmail.ts` & `src/lib/validation.ts` (auto-opening Gmail compose on valid submit + popup-blocker `mailto:` & copy fallback + honest confirmation copy).
2. Implement the safe checkout / pre-launch waitlist integration boundary (or genuine sandbox payment integration ONLY if owner has confirmed provider, credentials, and rights-approved titles).
3. Write thorough unit & integration tests for form validation, URL encoding, popup-blocked fallback, and rights-gate safety (`rights-guard.ts` never leaks unapproved downloads).
4. **STOP & ASK:** Report Phase 4 test results and ask explicit approval to start **Phase 5**.

### Phase 5 — Comprehensive QA, Multi-Device Browser Testing, SEO & Accessibility Audit
1. Execute full test suite (`lint`, `tsc`, unit tests, integration tests, production build).
2. Run headless browser E2E & visual checks across **320px, 375px, 430px, 768px, 1024px, 1280px, 1440px, and 1920px**:
   - Verify zero horizontal overflow
   - Verify zero console/network errors and zero broken images/links
   - Verify keyboard-only navigation and visible focus states
   - Verify Gmail compose URL trigger & fallback UI in browser
   - Verify rendered `<title>`, `<meta>`, canonical, OG, JSON-LD, `/sitemap.xml`, `/robots.txt`
   - Run automated accessibility audit (`axe-core` / Lighthouse) and Performance check; fix any defects found and re-run affected tests.
3. Record exact observed commands, outputs, and screenshot evidence paths in `docs/QA_REPORT.md`.
4. **STOP & ASK:** Present `docs/QA_REPORT.md` summary and ask explicit approval to start **Phase 6**.

### Phase 6 — Production Release Preparation & Owner Handover
1. Verify clean `.env.example`, zero leaked secrets, production build cleanliness, and `README.md` setup/maintenance guide.
2. Provide an actionable Owner Launch Checklist (adding final support email, completing copyright clearances in `src/data/books.ts`, connecting approved payment provider, configuring custom domain, deploying to free-tier hosting).
3. Do NOT deploy or spend money without explicit owner command. Deliver final handover report.

---

## 6. Mandatory Phase Completion Report Format

Every phase response MUST follow this exact template before stopping:
1. **Phase Completed & Date**
2. **Skills Loaded / Applied** (name + source)
3. **Files Created or Updated**
4. **Key Decisions, Deliverables & Design/Code Compliance Notes**
5. **Checks & Commands Executed** (exact commands + real observed pass/fail output; state `"Not run yet"` if none applicable in that phase)
6. **Open Risks, Blockers & Owner Questions Requiring Your Input**
7. **Preview of Next Phase**
8. **Direct Approval Gate Question:** *"Do you approve proceeding to Phase [N+1]?"*
