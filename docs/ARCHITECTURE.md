# ARCHITECTURE.md — Technical Stack, Directory Structure & Security Architecture
## Project: The Better You Library

**Version:** 1.0 (Phase 1)  
**Date:** December 7, 2026  
**Aligned Decisions:** `DEC-001` through `DEC-010`

---

## 1. Stack Selection & Justification

| Layer | Choice | Justification |
|---|---|---|
| **Framework** | **Next.js 16 (App Router) + React 19 + TypeScript (strict)** | Combines statically prerendered (SSG) marketing/catalog routes for top TTFB & US SEO with server-side Route Handlers (`/api/*`) required to protect `180 Pay` secrets, verify HMAC webhooks, proxy form submissions, and gate the Google Drive delivery link. |
| **Styling** | **Tailwind CSS v4 (`@theme` CSS-first) + `src/styles/tokens.css`** | 1:1 CSS custom property mapping from `DESIGN_TOKENS.md`, zero runtime CSS-in-JS overhead, native `@container` queries, and logical CSS support. |
| **Typography** | **`next/font/google`** (*Newsreader* + *Plus Jakarta Sans* + *JetBrains Mono* optional for tabular codes) | Self-hosted at build time with zero layout shift (`font-display: swap`), automatic subsetting, and zero third-party font requests at runtime. |
| **Payment Layer** | **180 Pay (`api.180core.cloud` + `pay.vaishora.com` SDK)** | Owner-confirmed gateway orchestrated strictly through server Route Handlers (`POST /api/v1/checkout/sessions`, `GET .../status`, `X-180-Signature` webhook verification) behind a safe `isCheckoutConfigured()` + `rightsGuard` boundary. |
| **Lead / Form API** | **180 Traffic Director (`api.180trafficdirector.pro`) + Gmail Compose** | Native accessible React form submits server-side via `/api/leads` -> `s5nzh2c2zy/submit` (avoiding the 404 `form-embed.js` and avoiding iframe styling/a11y loss), while `/contact` preserves deterministic Gmail Web Compose + `mailto:` + Copy fallbacks (`src/lib/gmail.ts`). |
| **Deployment Target** | **Cloudflare Workers (OpenNext / `vinext` adapter) or Vercel Hobby (`₹0/mo`)** | Supports both static edge caching for SSG pages and serverless Route Handlers for `/api/*` within the ₹0/mo hosting budget. Cloudflare Workers explicitly allows commercial sites on its free tier. |
| **Testing** | **Vitest + Testing Library (`jsdom`) + Playwright + `@axe-core/playwright`** | Covers unit invariants (rights-guard, Gmail URL builder, webhook HMAC, form validation), component accessibility, and 8-viewport responsive E2E browser checks. |

---

## 2. Directory Structure

```text
project-root/
├── public/
│   ├── images/                     # Original editorial SVG illustrations & OG graphics (zero scraped covers)
│   └── icons/                      # Bespoke favicons & app icons
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root HTML, fonts, SkipToContent, Header, Footer, metadataBase
│   │   ├── page.tsx                # Home (/) — SSG editorial storefront
│   │   ├── library/page.tsx        # Library Explorer (/library) — collections, themes, search, rights transparency
│   │   ├── bundle/page.tsx         # Bundle Offer & Checkout Boundary (/bundle)
│   │   ├── about/page.tsx          # Editorial Philosophy & Curation Standards (/about)
│   │   ├── contact/page.tsx        # Contact Form (Gmail Compose + 180 Lead API + Fallbacks) (/contact)
│   │   ├── faq/page.tsx            # Practical Buyer FAQ (/faq)
│   │   ├── checkout/
│   │   │   └── success/page.tsx    # Post-payment server-verified Drive delivery view (robots: noindex, nofollow)
│   │   ├── terms/page.tsx          # Draft Terms of Service
│   │   ├── privacy/page.tsx        # Draft Privacy Policy
│   │   ├── refund-policy/page.tsx  # Draft Refund & Cancellation Policy
│   │   ├── delivery-policy/page.tsx# Draft Digital Delivery Policy
│   │   ├── copyright/page.tsx      # Draft Copyright, Rights Ledger & DMCA Notice
│   │   ├── api/
│   │   │   ├── checkout/session/route.ts   # Server-side 180 Pay session creation (checks rightsGuard + env)
│   │   │   ├── webhooks/180/route.ts       # HMAC SHA-256 verification for 180 Pay events
│   │   │   ├── delivery/route.ts           # Verifies paid session before returning APPROVED_LIBRARY_DELIVERY_URL
│   │   │   └── leads/route.ts              # Validated server proxy to 180 Traffic Director form submit API
│   │   ├── sitemap.ts              # Dynamic XML sitemap (excludes /checkout/* & /api/*)
│   │   ├── robots.ts               # Robots directives allowing crawlable storefront, blocking /api & /checkout
│   │   └── not-found.tsx           # Branded editorial 404 recovery page
│   ├── components/
│   │   ├── layout/                 # Header, MobileDrawer (<dialog> swipe/Esc), Footer, Container, SectionWrapper
│   │   ├── navigation/             # NavLinks, Breadcrumbs, SkipToContent
│   │   ├── sections/               # Hero, TrustStrip, CollectionShowcase, CategoriesGrid, WhatIncluded,
│   │   │                           # DeliveryWorkflow, EditorialPreview, ComparisonTable, FAQSection, FinalCTA
│   │   ├── library/                # BookSpecimenCard, LibraryExplorer, CollectionTabs, CategoryPills, RightsBadge
│   │   ├── checkout/               # CheckoutBoundaryButton, OneEightyPayLauncher, DeliveryVerificationCard
│   │   ├── forms/                  # ContactForm, WaitlistForm
│   │   └── ui/                     # Button, Badge, Card, Accordion, Input, Select, Textarea, Alert, Modal
│   ├── config/
│   │   └── site.ts                 # Centralized brand metadata, nav links, supportEmail guard, integration flags
│   ├── data/
│   │   ├── books.ts                # Typed 29 working titles + 4 PD backup candidates with strict RightsRecord
│   │   ├── categories.ts           # 6 growth pillars & learning tracks
│   │   ├── packages.ts             # Offer tiers ($9.99 / $14.99 / $19.99 hypotheses) & companion assets
│   │   └── faqs.ts                 # Confirmed vs pending FAQ entries
│   ├── lib/
│   │   ├── gmail.ts                # Pure Gmail Web Compose + mailto URL builders
│   │   ├── validation.ts           # Accessible form schema & field error formatting
│   │   ├── rights-guard.ts         # Enforces ONLY status === "approved" titles enable purchase/delivery
│   │   ├── one-eighty-pay.ts       # Server-only 180 Pay API client & HMAC SHA-256 signature helper
│   │   ├── traffic-director.ts     # Server-only 180 Traffic Director form submit helper (s5nzh2c2zy)
│   │   └── seo.ts                  # Metadata builders & JSON-LD generators
│   ├── styles/
│   │   ├── tokens.css              # 1:1 implementation of docs/DESIGN_TOKENS.md
│   │   └── globals.css             # Tailwind v4 @import + @theme mapping, focus rings, reduced-motion, forced-colors
│   └── types/
│       └── library.ts              # Shared TypeScript interfaces
├── docs/                           # Complete pre-code & QA documentation suite
├── tests/
│   ├── unit/                       # gmail.ts, validation.ts, rights-guard.ts, hmac signature, catalog selectors
│   ├── integration/                # ContactForm fallbacks, LibraryExplorer filtering, MobileDrawer keyboard/a11y
│   └── e2e/                        # Playwright 8-viewport responsive checks, axe-core, SEO, console/network checks
├── .env.example                    # Documented public & private env var names ONLY (zero real secrets)
├── next.config.ts                  # Security headers, image config, clean routing
└── package.json
```

---

## 3. Data Models & Rights-Gate Architecture

### 3.1 Book & Rights Model (`src/types/library.ts`)
```ts
export type RightsStatus = "draft" | "rights_review" | "approved" | "blocked";
export type CollectionId = "iconic-15" | "hidden-shelf" | "pd-candidate";
export type RightsBasis = "public_domain" | "written_license" | "original_work" | "not_cleared";

export interface BookRecord {
  id: string;
  slug: string;
  order: number;
  title: string;
  author: string;
  collection: CollectionId;
  categoryId: CategoryId;
  edition: string;
  publicationYear: number | null;
  authorDeathYear: number | null; // null if living
  territories: ("US" | "IN")[];
  rightsBasis: RightsBasis;
  usStatusNote: string;
  indiaStatusNote: string;
  licenceEvidence: string;
  formatsAllowed: ("PDF" | "EPUB")[];
  bundleAllowed: boolean;
  coverRights: "original_specimen" | "cleared" | "none";
  marketingExcerptRights: "original_commentary_only" | "cleared" | "none";
  editorialSummary: string; // 100% original commentary written for this site
  fiveKeyThemes: string[];  // Original thematic takeaways (never copied text)
  reviewedBy: string;
  reviewedAt: string | null;
  status: RightsStatus;
}
```

### 3.2 `rights-guard.ts` Invariants
- `isTitleApprovedForBundle(book)`: Returns `true` **ONLY** when `book.status === "approved" && book.bundleAllowed === true && book.territories.includes("US") && book.territories.includes("IN")`.
- `canActivateLiveCheckout(books, env)`: Returns `true` **ONLY** when at least 1 title passes `isTitleApprovedForBundle`, **zero** unapproved titles are falsely promised in the active purchasable SKU, `ONE_EIGHTY_CLIENT_ID` + `ONE_EIGHTY_CLIENT_SECRET` + `APPROVED_LIBRARY_DELIVERY_URL` are configured, AND `NEXT_PUBLIC_CHECKOUT_ENABLED === "true"`.
- **Fail-Closed Default:** On initial build (before owner confirms rights clearance & delivery Drive link), `canActivateLiveCheckout()` returns `false`, keeping `/bundle` and CTAs cleanly in **"Pre-Launch Preview / Waitlist"** mode.

---

## 4. Integration Data Flows

### 4.1 Contact & Lead Flow (`/contact` + `/waitlist`)
1. Client validates input (`name`, `email`, `subject`, `message`, optional `phone` depending on `s5nzh2c2zy` alignment) using accessible `:user-invalid` + `aria-invalid` + polite live region.
2. **Path A (Gmail Auto-Compose — when `NEXT_PUBLIC_SUPPORT_EMAIL` is configured):** Builds URL-safe `https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`, triggers `window.open(..., "_blank", "noopener,noreferrer")`, renders honest confirmation message (*"Your prefilled draft opened in Gmail—review and click Send..."*) plus immediate fallback box (`Open in Gmail`, `mailto:`, `Copy Message Summary`).
3. **Path B (180 Traffic Director Lead Sync — `/api/leads`):** Posts validated payload (with explicit user consent checkbox/disclosure) to Next.js Route Handler `POST /api/leads`, which forwards `{ values, referrer }` to `POST https://api.180trafficdirector.pro/api/public/forms/${FORM_SLUG}/submit`. Never loads the broken `form-embed.js` script, and never sends private keys to the client.

### 4.2 180 Pay Checkout & Google Drive Delivery Flow
1. User clicks **Purchase** on `/bundle` (only active when `canActivateLiveCheckout()` is `true`).
2. Client calls `POST /api/checkout/session` (no secret on client; server validates price against server-side `packages.ts`, never trusting client-supplied amounts!).
3. Server calls `POST https://api.180core.cloud/api/v1/checkout/sessions` with `ONE_EIGHTY_CLIENT_ID` & `ONE_EIGHTY_CLIENT_SECRET`, returning `{ sessionId }`.
4. Client launches `window.OneEighty.pay.checkout({ sessionId, uxMode: "bottom_sheet", ... })` via dynamically loaded `https://pay.vaishora.com/sdk/v1/180-core-sdk.min.js`.
5. On completion (`onSuccess` or `returnUrl` -> `/checkout/success?session_id=...`), `/checkout/success` calls `GET /api/delivery?session_id=...`.
6. `/api/delivery` verifies payment status server-side via `GET https://api.180core.cloud/api/v1/checkout/sessions/:id/status` (and/or webhook ledger populated by `POST /api/webhooks/180` verified via `X-180-Signature` HMAC SHA-256).
7. **Only** if payment is verified `PAID` **AND** `rightsGuard` permits delivery does `/api/delivery` return the private `APPROVED_LIBRARY_DELIVERY_URL` (Google Drive folder containing **only** rights-cleared files).

---

## 5. Security, Secrets & Privacy Architecture

### Environment Variable Separation
| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical domain for SEO metadata & sitemap |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Public | Centralized Gmail compose & footer support recipient (`[MISSING_OWNER_INPUT]` guard if unset) |
| `NEXT_PUBLIC_CHECKOUT_ENABLED` | Public | `"false"` until rights + Drive + 180 Pay US tax/payout checks confirmed |
| `ONE_EIGHTY_CLIENT_ID` | **Server-Only** | 180 Pay API authentication |
| `ONE_EIGHTY_CLIENT_SECRET` | **Server-Only** | 180 Pay session creation secret (NEVER exposed to browser) |
| `ONE_EIGHTY_WEBHOOK_SECRET` | **Server-Only** | HMAC SHA-256 verification of `X-180-Signature` |
| `TD_FORM_SLUG` | **Server-Only** | 180 Traffic Director form slug (`s5nzh2c2zy`) |
| `TD_FORM_API_KEY` | **Server-Only** | Optional server-side submissions read key (never sent in browser) |
| `APPROVED_LIBRARY_DELIVERY_URL` | **Server-Only** | Verified Google Drive delivery folder URL (released ONLY post-payment) |

### HTTP Security Headers (`next.config.ts`)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` + CSP `frame-ancestors 'none'`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Cross-Origin-Opener-Policy: same-origin-allow-popups` (explicitly required so Gmail Compose popups and 180 Pay windows work cleanly without breaking XS-leaks protection!)
- CSP `script-src`: allowlists `https://pay.vaishora.com` only when checkout is enabled; `object-src 'none'`; `base-uri 'none'`.
- **Zero Analytics / Tracking Pixels** until owner provides explicit legal consent & privacy disclosures.
