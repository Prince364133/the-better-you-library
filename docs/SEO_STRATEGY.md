# SEO_STRATEGY.md — Technical SEO, Metadata & Core Web Vitals Blueprint
## Project: The Better You Library

**Version:** 1.0 (Phase 1)  
**Date:** December 7, 2026  
**Target Market:** United States (`en-US`, USD `$`)

---

## 1. Search Intent & Keyword Architecture (US Market)

### Primary & Secondary Keyword Clusters
| Page Route | Primary Search Intent | Target Topic Cluster |
|---|---|---|
| `/` (Home) | Curated personal development library vs. bloated bundles/subscriptions | `curated personal growth ebook library`, `self-improvement book collection pdf epub`, `one-time book bundle alternative` |
| `/library` | Browsing specific philosophical, mindset & classic self-help titles | `classic self help ebooks epub pdf`, `stoic philosophy reading collection`, `personal growth reading roadmap` |
| `/bundle` | Commercial evaluation (formats, device compatibility, pricing) | `personal growth digital library pdf epub`, `kindle apple books self help bundle`, `habit tracker and reading guides` |
| `/about` | Brand trust, editorial curation & legal transparency | `ethically curated ebook collection`, `public domain self help classics` |
| `/faq` | Pre-purchase technical & licensing questions | `epub vs pdf personal growth ebooks`, `how to send epub to kindle` |

> **Keyword Compliance Rule:** Never stuff unlicensed copyrighted bestseller titles or living authors into spammy `<meta name="keywords">` or clickbait tags. Every page title and description must strictly reflect verified, honest page content.

---

## 2. Per-Page Metadata & Heading Hierarchy Matrix

All metadata uses Next.js `Metadata` API (`metadataBase` from `NEXT_PUBLIC_SITE_URL`), unique `<title>` (`<= 60 chars`), unique `<meta name="description">` (`140–158 chars`), self-referencing `alternates.canonical`, and a strict **single `<h1>`** per route.

| Route | Title Template | Meta Description Summary | Index Directive |
|---|---|---|---|
| `/` | `The Better You Library — Curated Personal-Growth Ebooks & Guides` | Discover a curated personal-growth digital library combining iconic foundations and overlooked classics, organized into 6 themes for PDF & EPUB reading. | `index, follow` |
| `/library` | `Browse the Library — The Iconic 15 & The Hidden Shelf` | Explore all 29 shortlist titles and verified public-domain classics across 6 growth themes with transparent edition and rights-review status. | `index, follow` |
| `/bundle` | `Library Editions, Formats & Pricing — The Better You Library` | Compare digital library formats (PDF + EPUB), Kindle & Apple Books compatibility, original companion guides, and pre-launch availability. | `index, follow` |
| `/about` | `Our Curation Philosophy — The Better You Library` | Learn why we curate focused, dual-jurisdiction cleared reading paths instead of 1,000-file PDF mega-dumps. | `index, follow` |
| `/faq` | `Frequently Asked Questions — Formats, Devices & Licensing` | Clear answers on EPUB and PDF reading, Kindle/iPad/phone compatibility, licensing transparency, and digital delivery. | `index, follow` |
| `/contact` | `Contact & Author Licensing — The Better You Library` | Reach out about ebook formats, independent author revenue-share licensing, or copyright inquiries via prefilled Gmail compose. | `index, follow` |
| `/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/copyright` | `[Policy Name] (Draft) — The Better You Library` | Clear draft policy documentation outlining current digital library practices and pending legal disclosures. | `index, follow` (or `noindex` if owner prefers drafts private—default `index, follow` with clear Draft badge) |
| `/checkout/success` | `Order Delivery Verification — The Better You Library` | Post-purchase verification and secure access page for confirmed digital library orders. | **`noindex, nofollow`** |

---

## 3. Open Graph, Twitter Cards, Sitemap & Robots

- **Open Graph (`og:*`) & Twitter (`summary_large_image`):** Every indexable page sets `og:title`, `og:description`, `og:url`, `og:type` (`website`), `og:locale` (`en_US`), `og:siteName`, and a dedicated high-contrast `1200×630` Forest Green + Warm Ivory branded OG preview image (`/images/og-library.png` or dynamic `opengraph-image` asset).
- **`src/app/sitemap.ts`:** Automatically lists `/`, `/library`, `/bundle`, `/about`, `/faq`, `/contact`, and policy pages with `changeFrequency` & `priority`. Strictly **excludes** `/checkout/*` and `/api/*`.
- **`src/app/robots.ts`:** Allows `/` (`User-agent: *`), explicitly disallows `/api/` and `/checkout/`, and references `${SITE_URL}/sitemap.xml`.

---

## 4. JSON-LD Structured Data (Aligned with May 2026 Google Guidelines)

> **2026 Policy Check:** Google retired `FAQPage` SERP rich results on **May 7, 2026**. We keep accessible visible `<details>` FAQs for users and AI citation readability without counting on deprecated FAQ rich snippets, and strictly avoid fake `AggregateRating` / `Review` markup.

| Schema Type | Target Route(s) | Exact Grounded Fields |
|---|---|---|
| **`Organization`** | All routes (`layout.tsx`) | `name`, `url`, `logo`, `contactPoint` (ONLY when real support email is set) |
| **`WebSite`** | `/` | `name`, `url`, `description`, `inLanguage: "en-US"` |
| **`CollectionPage`** | `/library` | `name`, `description`, `url`, `numberOfItems` matching rendered catalog cards |
| **`BreadcrumbList`** | All subpages (`/library`, `/bundle`, `/about`, `/faq`, `/contact`, legal) | Accurate 2-level breadcrumb chain (`Home -> Page`) matching visible breadcrumbs |
| **`Product` / `Offer`** | `/bundle` (**CONDITIONAL**) | Emitted **ONLY** once owner confirms final USD price, `status === "approved"` launch SKU, and live checkout (`availability: InStock` / `PreOrder`). Never emitted with speculative prices or fake reviews! |

*(XSS Safety: Serialize JSON-LD via `JSON.stringify(schema).replace(/</g, "\\u003c")`.)*

---

## 5. Internal Linking & Core Web Vitals Optimization Plan

### Internal Linking Hub Map
- **Home (`/`)** -> links topically to `/library?collection=iconic-15`, `/library?collection=hidden-shelf`, all 6 `/library?category=...` routes, `/bundle`, `/about`, `/faq`, `/contact`.
- **Library (`/library`)** -> links to `/bundle` (CTA), `/about` (curation standards), `/copyright` (rights ledger explanation), and `/contact?reason=author-licensing` (indie author partnerships).
- **Bundle (`/bundle`)** -> links back to `/library` (inspect titles), `/faq` (device compatibility), `/refund-policy`, `/delivery-policy`.

### Core Web Vitals Targets (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`)
1. **LCP Optimization:** Above-the-fold hero device illustration renders immediately in initial HTML/SSR with `fetchpriority="high"` / `loading="eager"`, zero JS render-blockers, and `next/font` preloaded `swap`.
2. **CLS Prevention:** Explicit `width`, `height`, and `aspect-ratio` on all SVG/raster visuals; zero injected top banners above rendered content.
3. **INP Optimization:** Marketing pages are React Server Components (`0kb` client JS for static sections); interactive filtering (`LibraryExplorer`) and forms (`ContactForm`) are isolated lightweight Client Components using `startTransition` for crisp filter responsiveness.
4. **Below-the-Fold Optimization:** `loading="lazy"` on below-the-fold media and `content-visibility: auto` with explicit `contain-intrinsic-size` on large catalog grids.
