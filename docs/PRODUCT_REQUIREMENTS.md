# PRODUCT_REQUIREMENTS.md — Product Scope, Personas & Acceptance Criteria
## Project: The Better You Library (`The Iconic 15 + The Hidden Shelf`)

**Version:** 1.0 (Phase 1)  
**Date:** December 7, 2026  
**Source Authority:** Strictly derived from `DATA.md`, `PROMPT.md`, and `docs/RESEARCH.md`

---

## 1. Product Vision & Scope

**The Better You Library** is a US-facing, editorially curated digital personal-growth ebook library and reading companion storefront operated from India within a strict **₹5,000 INR** initial validation budget. Unlike $1–$4 mega-bundles dumping 1,000+ unverified PDFs or recurring $60–$197/year summary apps, this product sells clarity, reading structure, clean PDF + EPUB files, and original companion study guides/trackers—with **zero unlicensed copyrighted books exposed**.

### In Scope (Phases 1–6)
1. **Multi-Device Responsive Flagship Storefront (`/`, `/library`, `/bundle`, `/about`, `/contact`, `/faq`)** optimized for `320px` small mobile through `2560px+` ultrawide desktop.
2. **Dual-Collection & 6-Theme Catalog Explorer (`/library`)** showcasing *Collection 01: The Iconic 15* and *Collection 02: The Hidden Shelf* (plus alternative cleared public-domain shortlist transparency), filterable by collection, theme, rights status, and keyword search.
3. **Strict Rights-Gated Data Model (`rights-guard.ts`)** tracking `draft | rights_review | approved | blocked` per title so zero unlicensed copyrighted files or download links are ever exposed.
4. **Contact & Lead Intake (`/contact` + Pre-Launch Waitlist):**
   - Accessible client-validated form integrating with the owner's **180 Traffic Director** lead endpoint (`s5nzh2c2zy`) via server Route Handler (with clear privacy disclosure & schema alignment) **AND** preserving the mandatory **Gmail Web Compose auto-open + `mailto:` + Copy Message fallback** flow (`PROMPT.md` §4A / `DATA.md` §8) once `NEXT_PUBLIC_SUPPORT_EMAIL` is confirmed.
5. **180 Pay Checkout & Server-Gated Google Drive Delivery Boundary (`/bundle`, `/checkout/success`, `/api/checkout/*`, `/api/delivery`):**
   - Clean integration architecture for **180 Pay** (`api.180core.cloud` + `pay.vaishora.com` SDK) with HMAC SHA-256 webhook verification and gated Drive delivery.
   - Safely held behind a **"Pre-Launch / Rights Review Boundary"** until the owner supplies verified USD settlement readiness, the approved Google Drive URL, and marks launch titles `status: "approved"`.
6. **Draft Policy & Legal Pages (`/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/copyright`)** transparently flagging `[MISSING_OWNER_INPUT]` entity/legal fields.
7. **Technical SEO & Accessibility Foundations:** Per-route metadata, canonical URLs, `sitemap.xml`, `robots.txt`, valid JSON-LD schemas, WCAG 2.2 AA compliance, and Core Web Vitals optimization.

### Explicit Exclusions (Zero Tolerance)
- **NO** hosting, selling, or linking copyrighted books without documented `status: "approved"` clearance.
- **NO** scraped publisher covers, counterfeit covers, or long copyrighted book excerpts.
- **NO** fake testimonials, fake customer counts, star ratings, founder bios, contact emails, legal addresses, countdown timers, or crossed-out anchor discounts.
- **NO** "banned," "censored," or "forbidden" claims for *The Hidden Shelf*.
- **NO** claiming the contact form sends Gmail emails silently in the background.
- **NO** installing Meta Pixel / Google Analytics until owner approves tracking consent & privacy text.
- **NO** recurring paid SaaS infrastructure or leaking private keys/secrets client-side.

---

## 2. Target Reader Personas (`[HYPOTHESIS]`)

| Persona | Profile | Core Problem | What Converts Them |
|---|---|---|---|
| **1. Intentional Habit Builder (US, 25–38)** | Busy professional tired of algorithm feeds and $15/mo summary subscriptions. | Decision paralysis across hundreds of self-help books; wants a structured path without clutter. | 6-pillar curriculum, 1-page original reading guides, habit/reading trackers, one-time pricing. |
| **2. Curious Deep Thinker (US, 26–44)** | Reads psychology, stoicism, and behavioral ideas; dislikes surface-level hustle tropes. | Wants overlooked classics and deeper philosophy paired cleanly on mobile/Kindle/tablet. | *The Hidden Shelf* positioning, clean EPUB/PDF formatting, honest editorial curation notes. |
| **3. Value-Conscious Digital Planner User (US, 24–40)** | Uses Apple Books, Kindle, iPad, or Notion/PDF planners; skeptical of scammy $2 Etsy dumps. | Distrusts broken scans and shady PDF links on random marketplaces. | Transparent rights/provenance disclosure, device compatibility clarity, calm editorial UI. |

---

## 3. Core User Stories

- **US-01 (Ad/Organic Landing):** As a US visitor clicking a Meta Ad or organic post, I want to immediately understand what the curated library includes, how it differs from spammy PDF dumps, and what devices it supports so I can evaluate trust within 5 seconds.
- **US-02 (Library Discovery & Transparency):** As a prospective buyer on `/library`, I want to switch between *The Iconic 15* and *The Hidden Shelf*, filter by the 6 themes, search by title/author/topic, and clearly see which titles are cleared classics vs. under licensing review so I never feel misled.
- **US-03 (Offer & Compatibility Evaluation):** As a cautious buyer on `/bundle`, I want to inspect exact inclusions, formats (PDF + EPUB), device steps (Kindle, Apple Books, Kobo, Phone/PC), pricing transparency, and refund/support expectations before attempting checkout.
- **US-04 (Checkout & Safe Delivery):** As a verified buyer (once checkout & rights are live), I want a smooth USD/INR checkout via 180 Pay and immediate verified access to the cleared digital library delivery link—without broken links or public URL leaks.
- **US-05 (Support & Author Inquiries):** As a visitor or indie author on `/contact`, I want accessible inline validation and a seamless inquiry submission that opens my prefilled Gmail compose draft (with `mailto:` + copy fallbacks) and/or logs my inquiry cleanly with explicit consent.
- **US-06 (Keyboard & Screen-Reader Accessibility):** As a keyboard or screen-reader user on mobile or desktop, I want every menu, drawer, tab, filter, accordion, and form error announced clearly with visible focus indicators and ≥ 44×44px touch targets.

---

## 4. Functional Requirements

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| **FR-01** | **Rights-Gated Catalog Engine** | P0 | Every title in `src/data/books.ts` carries full rights schema (`status`, `territories`, `rights_basis`, `edition`, etc.). `rights-guard.ts` strictly blocks any download URL, preview file, or purchasable bundle claim for non-`approved` titles. |
| **FR-02** | **Dual-Collection Showcase & Explorer** | P0 | `/` previews both collections; `/library` provides accessible tabs (`All`, `The Iconic 15`, `The Hidden Shelf`), 6-theme filter pills, keyword `<search>`, URL query-param sync, and clear empty-filter recovery state. |
| **FR-03** | **Transparent Status Communication** | P0 | Book cards display non-color-only `RightsBadge` (`Cleared Classic`, `Rights Review`, `Territory Restricted`) using shape/icon + text so users know exact launch catalog status honestly. |
| **FR-04** | **Bespoke Original Editorial Art** | P0 | Zero scraped/mimicked covers. Generate original typographic book specimen cards, 6-pillar curriculum SVG diagram, and multi-device reading UI mockups. |
| **FR-05** | **Contact Form (Gmail + 180 Traffic Director)** | P0 | Collects Name, Email, Subject/Reason, Message (+ optional Phone only if required by owner's updated `s5nzh2c2zy` form schema—see `DEC-009`). Client validates on blur/submit (`:user-invalid` + synced `aria-invalid` + polite live announcer). If `NEXT_PUBLIC_SUPPORT_EMAIL` is set, opens Gmail Compose (`window.open(..., "_blank", "noopener,noreferrer")`), displays honest Send-in-Gmail notice, and renders fallback `Open in Gmail`, `mailto:`, and `Copy Summary`. Submits lead payload via `/api/leads` to `180trafficdirector.pro` when consented/configured without exposing private API keys client-side. |
| **FR-06** | **180 Pay Checkout & Drive Delivery Gate** | P0 | Server Route `/api/checkout/session` authenticates to `api.180core.cloud` using server env secrets; `/api/webhooks/180` verifies `X-180-Signature` HMAC SHA-256 (`crypto.timingSafeEqual`); `/api/delivery` returns `APPROVED_LIBRARY_DELIVERY_URL` ONLY when both session payment is `PAID` and `rights-guard.ts` permits live fulfillment. Disabled safely with Pre-Launch Waitlist / Preview state while credentials/rights/Drive URL are pending. |
| **FR-07** | **Multi-Page Navigation & Legal Drafts** | P0 | Routes `/`, `/library`, `/bundle`, `/about`, `/contact`, `/faq`, `/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/copyright`, `/checkout/success` (`noindex`). Unconfirmed owner fields clearly marked as pending draft placeholders. |
| **FR-08** | **Technical SEO & Discoverability** | P1 | Unique `<title>`, `<meta name="description">`, single `<h1>`, canonical URLs, OG/Twitter cards, `/sitemap.xml`, `/robots.txt`, and factual JSON-LD (`Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList`). |

---

## 5. Non-Functional Requirements

| Category | Target / Constraint |
|---|---|
| **Accessibility** | Target **WCAG 2.2 Level AA**: contrast ≥ 4.5:1 body / ≥ 3:1 large text & UI borders, 200% zoom reflow at `320px` with 0 horizontal overflow, full keyboard navigation, `prefers-reduced-motion` & `forced-colors` support, zero `axe-core` critical/serious violations. |
| **Responsive Viewports** | Native adaptive layouts verified at **`320px`, `375px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`** (scaling cleanly to `2560px+`). Touch targets ≥ `44×44px` on coarse pointers. |
| **Performance (CWV)** | LCP `< 2.5s`, CLS `< 0.1`, INP `< 200ms`. Minimal client JS (RSC-first), preloaded `next/font` with `swap`, explicit dimensions/aspect ratios on all media, `fetchpriority="high"` solely on above-the-fold hero visual. |
| **Security & Privacy** | Zero secrets in client bundles; strict CSP (`object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'none'`), `Referrer-Policy`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`; HMAC webhook verification; zero analytics/pixels loaded without owner approval. |
| **Budget & Ops** | ₹0/month hosting (Cloudflare Workers via OpenNext/vinext or Vercel Hobby); zero paid SaaS dependencies; maintainable TypeScript modules. |
