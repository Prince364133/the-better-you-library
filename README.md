# The Better You Library

> *"A better life begins with a better read."*  
> A curated, dual-jurisdiction rights-gated personal-growth digital storefront pairing **Collection 01: The Iconic 15** with **Collection 02: The Hidden Shelf**, organized across six reading themes in DRM-free PDF & EPUB formats.

---

## Architecture & Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript (`strict: true`)
- **Styling & Design System:** Tailwind CSS v4 CSS-first `@theme` mapped 1:1 from [docs/DESIGN_TOKENS.md](docs/DESIGN_TOKENS.md) & [docs/DESIGN.md](docs/DESIGN.md) (`src/styles/tokens.css` & `src/styles/globals.css`)
- **Typography:** Offline-safe self-hosted Latin variable `.woff2` fonts (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`) bundled via `next/font/local` in `src/fonts/`
- **Testing & QA:** Vitest + React Testing Library (`jsdom`), Playwright headless Chromium, and `@axe-core/playwright` WCAG 2.2 AA auditing

---

## Routes & API Endpoints

### Storefront Pages
- `/` — Editorial storefront landing (Hero + 11 planned sections)
- `/library` — Interactive Library Explorer (WAI-ARIA collection tabs, 6-theme filter pills, URL-synced filters, dual-jurisdiction status disclosures)
- `/bundle` — Digital editions, formats, device compatibility, provisional USD offer tiers, and fail-closed Pre-Launch Checkout Boundary
- `/about` — Curation philosophy, dual-jurisdiction (`US + India Section 22`) stewardship, and indie author licensing desk
- `/faq` — Reader format, transfer, licensing, and delivery FAQs
- `/contact` — Accessible inquiry form with synchronous Gmail Web Compose launch, popup-blocker & `mailto:` / clipboard fallbacks, and optional server lead sync
- `/checkout/success` — Private (`noindex, nofollow`) post-payment Drive fulfillment verification page
- Draft legal routes (`/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/copyright`) clearly displaying pending `[MISSING_OWNER_INPUT]` owner fields

### Server Route Handlers
- `POST /api/leads` — Server proxy (`src/lib/traffic-director.ts`) dynamically mapping live fields for 180 Traffic Director form `TD_FORM_SLUG`
- `POST /api/checkout/session` — Fail-closed `180 Pay` checkout session creator (`src/lib/one-eighty-pay.ts`), strictly locked behind `canActivateLiveCheckout`
- `POST /api/webhooks/180` — Constant-time `X-180-Signature` HMAC SHA-256 webhook verifier
- `GET /api/delivery?session_id=...` — Server-verified settlement + rights guard required before resolving `APPROVED_LIBRARY_DELIVERY_URL`

---

## Local Development & Testing

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template (never commit .env.local!)
cp .env.example .env.local

# 3. Start development server
npm run dev
```

### Verification Commands

| Check | Command |
|---|---|
| ESLint | `npm run lint` |
| TypeScript | `npm run type-check` |
| Unit & Component Tests | `npm run test` |
| Production Build | `npm run build` |
| Playwright E2E + Axe QA | `npm run test:e2e` |

*(Note: When running Playwright behind local corporate/sandbox proxy variables, ensure `NO_PROXY=127.0.0.1,localhost` or unset `HTTP_PROXY` so local `127.0.0.1:3100` checks connect directly.)*

---

## Environment Variables (`.env.example`)

| Variable | Exposure | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical base URL for SEO metadata, `sitemap.xml`, and `robots.txt` |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Public | Customer support inbox powering `/contact` Gmail Web Compose & `mailto:` |
| `NEXT_PUBLIC_CHECKOUT_ENABLED` | Public | `"false"` until rights clearance, rotated payment keys, and verified Drive folder are complete |
| `ONE_EIGHTY_API_BASE_URL` | Server-only | `https://api.180core.cloud` |
| `ONE_EIGHTY_CLIENT_ID` | Server-only | 180 Pay API client ID (rotated prior to launch) |
| `ONE_EIGHTY_CLIENT_SECRET` | Server-only | 180 Pay secret (never prefix with `NEXT_PUBLIC_`) |
| `ONE_EIGHTY_WEBHOOK_SECRET` | Server-only | HMAC SHA-256 secret verifying `X-180-Signature` |
| `TD_FORM_API_BASE_URL` | Server-only | `https://api.180trafficdirector.pro` |
| `TD_FORM_SLUG` | Server-only | 180 Traffic Director form slug (`s5nzh2c2zy`) |
| `TD_FORM_API_KEY` | Server-only | Private submissions REST key (never sent to client) |
| `APPROVED_LIBRARY_DELIVERY_URL` | Server-only | Google Drive folder URL revealed **only** post-payment for `approved` SKUs |

---

## Rights-Gated Publishing Workflow

All catalog titles live in [src/data/books.ts](src/data/books.ts) and are enforced fail-closed by [src/lib/rights-guard.ts](src/lib/rights-guard.ts):

1. Every title defaults to `status: "rights_review"` or `"blocked"` (`bundleAllowed: false`).
2. To include an edition in a live paid bundle, the owner must verify:
   - **US Public Domain** (pre-1931 or verified unrenewed) OR written commercial license, **AND**
   - **India Public Domain** (Indian Copyright Act Section 22: author death year `<= presentYear - 61`) OR written commercial license.
3. Only after documented verification should a title be updated to `status: "approved"`, `bundleAllowed: true`, `territories: ["US", "IN"]`, and its clean EPUB/PDF stored inside the delivery Drive folder.
4. Titles with split territory copyright (*How to Win Friends*, *Think and Grow Rich*) must remain `blocked` (`bundleAllowed: false`) until 2032 or formally licensed.

---

## Deployment Notes (`₹0/mo` Free-Tier Architecture)

This application intentionally uses SSR + Route Handlers (`/api/*`) without database costs so it deploys cleanly on:
- **Cloudflare Workers** (`@opennextjs/cloudflare` / `wrangler`) or
- **Vercel Hobby** (`vercel deploy`)

Before deploying commercially or spending ad budget:
1. Rotate all shared `180 Pay` and `180 Traffic Director` keys into `.env.local` / host encrypted secrets.
2. Confirm underlying Stripe USD India payout and US tax setup (or use an MoR fallback if cross-border Stripe settlement is unavailable).
3. Finalize [docs/IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md) owner launch checklist items (`NEXT_PUBLIC_SUPPORT_EMAIL`, entity name/address, finalized `s5nzh2c2zy` form fields, cleared titles, and `APPROVED_LIBRARY_DELIVERY_URL`).
