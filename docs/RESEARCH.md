# RESEARCH.md — Business, Financial, Legal, SEO & Technical Discovery
## Project: The Better You Library

**Date Checked:** December 7, 2026  
**Status Legend (from `DATA.md`):**
- `[CONFIRMED]` — Explicitly stated requirement/constraint from `DATA.md` / `PROMPT.md`
- `[HYPOTHESIS]` — Proposed positioning, pricing, or market assumption needing validation or owner confirmation
- `[NEEDS_VERIFICATION]` — Legal, platform, or financial item verified here or requiring final owner account/counsel confirmation
- `[MISSING_OWNER_INPUT]` — Required owner fact not yet provided; never fabricated

---

## 1. Executive Summary & Critical Phase 0 Alerts

1. **Product Positioning Is Sound; Copyright Shortlist Is the #1 Launch Blocker:** Only **8 of the 29 working titles** (plus **4 alternative public-domain candidates**, totaling **12 classics**) pass preliminary dual-jurisdiction (US + India) copyright checks—and even those require verifying exact pre-1931/pre-1965-death editions and translations. The other **21 working titles** are either modern copyrighted works (19 titles) or **cross-jurisdiction copyright traps** (*Think and Grow Rich* is US public domain but copyrighted in India until Jan 1, 2032; *How to Win Friends and Influence People* is Indian public domain but copyrighted in the US until Jan 1, 2032).
2. **Payment Landscape Changed Significantly in Late 2026:**
   - **Lemon Squeezy is sunsetting** (closed new sign-ups November 16, 2026; ceases processing payments March 31, 2027; Stripe Managed Payments migration excludes India entities). **Do not integrate.**
   - **Paddle** restricts standalone non-software content/ebook libraries under its Acceptable Use Policy. **High rejection risk.**
   - **Viable India-to-US options to test first:** **Gumroad** (full MoR, 10% + $0.50 + ~2.9% + $0.30, verify direct INR payout availability for new India accounts), **Payhip + Indian PayPal Business** (5% Payhip + 4.4% + $0.30 PayPal + 18% GST on PayPal fee + ~3–4% FX spread; US/CA/EU/UK tax facilitator, PayU incompatible with USD pricing), or **Dodo Payments** (4% + $0.40 base US card rate, India-friendly MoR; verify digital ebook bundle onboarding).
3. **Budget & FX Reality Check (Dec 7, 2026):** Live USD/INR stands at **~₹92.72–₹93.00 / $1 USD**, meaning the **₹5,000 INR ceiling equals ~$53.76–$53.94 USD** (tighter than the earlier ~$60 estimate). Wholesale `.com` domains at Cloudflare Registrar ($11.17/yr ≈ ₹1,036–₹1,050) and Porkbun ($11.08/yr ≈ ₹1,028–₹1,040) slightly exceed the ₹900 line item.
4. **Meta Ads CPA Warning:** Current 2026 US Meta Ads cold-traffic CPA for low-ticket digital books typically lands at **$25–$45**, while a $14.99 sale yields **~$10.25–$12.65** before refunds and royalties. Paid Meta Ads directly to a $9.99–$14.99 offer will likely lose money unless organic validation proves unusually high conversion or AOV is raised via premium workbooks/order bumps.
5. **Google Search Central 2026 SEO Update:** Google officially retired `FAQPage` SERP rich results on May 7, 2026. Keep clean accessible FAQs for buyers and AI retrieval, while prioritizing `Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList`, and strictly factual `Product`/`Offer` JSON-LD (only once real price/checkout is confirmed).

---

## 2. Workspace, Repo & Visual Asset Audit

### Existing Workspace Files (Inspected December 7, 2026)
| File | Size | Purpose & Observations |
|---|---|---|
| `PROMPT.md` | 24,603 bytes | Master 6-phase build instructions, non-negotiable IP/honesty guardrails, Gmail compose spec, and report templates. |
| `DATA.md` | 25,498 bytes | Source-of-truth business brief with `[CONFIRMED]`, `[HYPOTHESIS]`, `[NEEDS_VERIFICATION]`, and `[MISSING_OWNER_INPUT]` tags. |
| `raw_data.md` *(formerly `data.txt`)* | 25,864 bytes | Owner's raw strategic notes: competitive analysis, 29-title rationale, pricing hypotheses, 3 Meta Ad hooks, and dual-collection naming (*The Iconic 15* + *The Hidden Shelf*). |
| `business data.md` *(formerly `business data.txt`)* | 41,349 bytes | Earlier Python generator script containing draft `PROMPT.md`/`DATA.md` text; superseded by the newer root `PROMPT.md` and `DATA.md`, retained untouched. |

### Codebase & Tooling Status
- **Application Code:** Empty repository (no `package.json`, framework, `src/`, or `public/` directory yet).
- **Verified Local Runtime:** Node.js `v24.12.0`, npm `11.6.2`, npx `11.6.2`, Git `2.51.0.windows.1`, Python `3.13.7` (`pnpm` not installed).

### Visual & Image Asset Inventory
- **Local Images Found:** **0** (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`, logo files, favicons, and book cover mockups are all absent). `[CONFIRMED]`
- **Four Visual Concepts Identified in Owner Notes (`data.txt` & `DATA.md`):** `[HYPOTHESIS]`
  1. *Transformation / Growth Visual:* Reader using a tablet displaying the structured digital library layout.
  2. *Multi-Device Convenience Visual:* Phone, tablet, and laptop synced views demonstrating responsive access across devices.
  3. *Value / Structure Diagram:* Editorial visual mapping the 6 personal-growth pillars around the curated library.
  4. *Dual-Collection Framing:* Distinct visual treatments separating **Collection 01: The Iconic 15** from **Collection 02: The Hidden Shelf**.
- **Visual Asset Creation Plan (IP-Safe):**
  - **Zero scraped or mimicked publisher book covers.**
  - Generate **bespoke editorial SVG/CSS typographic book cards**, custom geometric library motifs, an interactive or rendered **6-pillar curriculum diagram**, and clean **device-frame UI preview mockups** (phone/tablet/desktop reading experience) tailored to our Forest Green / Warm Ivory / Muted Gold / Charcoal brand system.

---

## 3. Business Understanding & Market Positioning

### What the Business Sells vs. Does Not Sell
- **Sells (`[CONFIRMED]` intent / `[HYPOTHESIS]` scope):** A thoughtfully curated, multi-device personal-growth digital library (**PDF + EPUB** + web browsing/reading guidance) organized into **6 themes** across two editorial collections (*The Iconic 15* + *The Hidden Shelf*), paired with planned **original companion guides, reading roadmap, habit tracker, and goal-setting workbook**.
- **Does NOT Sell (`[CONFIRMED]`):**
  - Not a bloated 170–1,400+ random PDF mega-bundle.
  - Not unlicensed/pirated modern bestsellers or scraped publisher editions.
  - Not "banned," "censored," or "forbidden" books (never misrepresent *The Hidden Shelf* as suppressed material).
  - Not guaranteed wealth, career shortcuts, or mental-health/medical cures.

### Target Audience & Likely Objections (`[HYPOTHESIS]`)
- **Target Market:** US adults (initial test hypothesis: ages 25–44) seeking structured self-improvement without decision paralysis—habit/productivity builders, behavioral psychology readers, personal finance beginners, stoic/philosophy readers, and intentional digital-planner users.
- **Top Buying Objections (Must Be Answered Transparently on Site):**
  1. *"Are these full books or AI/short summaries?"* (Depends on confirmed launch SKU—must state clearly!)
  2. *"Is this legal/licensed or shady pirated PDFs?"* (Must explain public-domain provenance & indie licenses transparently.)
  3. *"What formats work on Kindle, Apple Books, Kobo, iPhone, Android, or PC?"* (EPUB + PDF + Send-to-Kindle / Apple Books instructions.)
  4. *"Why pay $9.99–$19.99 when Etsy has 1,000 PDFs for $2?"* (Editorial curation, clean formatting, zero broken scans, original reading guides, and reading roadmap.)
  5. *"Is it a subscription or one-time payment? What is the refund policy?"* (One-time purchase; refund terms pending owner confirmation.)

### Competitive Landscape Benchmark (Verified Dec 7, 2026)
| Competitor Category | Examples | Pricing (2026) | Positioning / Weakness | Our Differentiation |
|---|---|---|---|---|
| **Mega-Bundle Volume Sellers** | Etsy / Gumroad "1,000+ Self-Help PDFs" | ~$1–$4 one-time | Cluttered unverified files, broken formatting, high copyright/takedown risk (Etsy flags famous book titles in tags). | Verified legal provenance, structured 6-theme curriculum, clean PDF+EPUB QA, original reading guides. |
| **Microlearning Summary Subscriptions** | **Blinkist** (~$99.99/yr Premium, ~$79.99 promo; ~$139.99–$174.99/yr Pro)<br>**Shortform** ($24/mo or ~$197/yr)<br>**Headway** (~$59.99–$89.99/yr annual promos) | $60–$197/year recurring | Subscription fatigue; 15-min summaries strip nuance, storytelling, and ownership; you lose access when you cancel. | One-time low-ticket purchase ($9.99–$19.99); permanent downloaded files (once cleared) + original action guides without recurring lock-in. |
| **Individual Retail Ebooks** | Kindle / Apple Books / Kobo | $10–$18 *per single book* | High cost ($290–$450+ for 29 titles) + decision paralysis on where to start. | Curated starting path across 6 growth pillars with a single structured entry point. |

### Meta Ads Creative-to-Landing Alignment (`[HYPOTHESIS]`)
- **Angle 1 — Transformation:** *"Your next chapter starts with what you read today."* / *"A little reading today. A different perspective tomorrow."* -> Hero + Sample Guide preview.
- **Angle 2 — Multi-Device Convenience:** *"29 carefully selected personal-growth ebooks. One digital library. Read wherever life takes you."* -> Device compatibility & PDF+EPUB workflow section.
- **Angle 3 — Structured Value:** *"One library. Six areas of personal growth. Start building better habits today."* -> 6-Category Explorer & Collection Comparison.

---

## 4. Financial, "Bills/Costs," Payment Eligibility & Unit Economics Analysis

### 4.1 ₹5,000 INR Lean Launch Budget Audit (Dec 7, 2026 FX: `1 USD ≈ ₹92.72–₹93.00`)
At ~₹92.85/USD mid-market, **₹5,000 INR ≈ $53.85 USD** (down from the ~$60 assumption in `DATA.md`).

| Budget Item | `DATA.md` Allocation | Verified 2026 Market Cost | Variance / Action |
|---|---|---|---|
| **Custom Domain (`.com`)** | ₹900 | **Cloudflare Registrar:** $11.17/yr (~₹1,036–₹1,050)<br>**Porkbun:** $11.08/yr (~₹1,028–₹1,040) | **+₹130–₹150 over line item.** Defer purchase until brand/trademark cleared & checkout tested; deduct variance from Contingency. |
| **Website & Edge Hosting** | ₹0 | **Vercel Hobby** or **Cloudflare Workers Static Assets** free tier ($0/mo) | **₹0.** Note: check Vercel Hobby commercial-use terms carefully; **Cloudflare Workers Static Assets / Pages free tier explicitly permits commercial static sites**, making Cloudflare the safer ₹0 commercial launch host. |
| **Ebook Formatting & QA** | ₹500 | ₹0–₹500 (Calibre, Pandoc, Sigil, WeasyPrint are free open-source) | On budget; ₹0 if formatted in-house. |
| **Brand & Creative Assets** | ₹0 | ₹0 (In-house bespoke SVG/HTML editorial artwork) | On budget. |
| **Meta Ads Validation Reserve** | ₹1,500 (~$16.15 USD) | Locked until organic demand + working checkout exist | Hold back; $16 is too small for cold Purchase optimization (see §4.3). |
| **Contingency & Payment Testing** | ₹2,100 | ₹1,950–₹2,100 (Live $1–$15 test checkout + FX spread + domain buffer) | Adequate for initial live payment tests. |
| **TOTAL CAPITAL CEILING** | **₹5,000** | **≤ ₹5,000** | Strictly zero recurring SaaS subscriptions. |

---

### 4.2 2026 Payment Processor & Merchant-of-Record Comparison (India → US USD Digital Goods)

| Provider | 2026 India Eligibility & AUP Fit | Official Transaction Fees (Verified Dec 2026) | US Sales Tax / MoR Status | India Payout Mechanism, Minimums & FX Impact | Verdict |
|---|---|---|---|---|---|
| **Gumroad** | Open to Indian creators (verify live Payout Settings on newly created accounts; `data.txt` noted historical new-account direct-bank limits). Digital books explicitly supported. | **10% + $0.50** direct sales + card processing (**~2.9% + $0.30**). Discover sales: flat **30%**. Drops to 5% + $0.50 above $20k/mo. | **Yes — Full Merchant of Record (MoR).** Handles US sales tax, EU/UK VAT, global digital taxes. | Direct INR deposit to Indian bank account (**$100 USD minimum threshold**, weekly Tuesdays, 7-day safety hold, USD->INR conversion on sale date). If direct bank blocked on a new account, PayPal Connect or PayPal payout (**2% payout fee**) applies. | **Recommended Option A** (Verify live payout tab on test account first). |
| **Payhip + PayPal Business (India)** | Supports Indian sellers. **CRITICAL:** PayU India requires matching INR store currency (incompatible with USD checkout). For USD checkout, must link an **Indian PayPal Business account** (Indian PayPal supports international receiving—matches US buyers—but fails for domestic INR buyers). | **Payhip Free:** $0/mo + **5%**.<br>**Plus:** $29/mo + 2% (breaks even >$967/mo).<br>**Pro:** $99/mo + 0% (breaks even >$3,500/mo).<br>**Plus PayPal India fees:** **4.4% + $0.30** + **18% GST on PayPal fee**. | **Marketplace Facilitator** for **US sales tax**, Canada, and EU/UK VAT (not full global MoR for every non-covered territory). | PayPal auto-withdraws USD to Indian bank account under RBI/FEMA OPGSP/PA-CB rules (requires PAN, Purpose Code e.g. P0802/P0807/P0102/P0104, FIRA/eFIRC). **PayPal FX spread: ~3.0%–4.0%** below mid-market. | **Recommended Option B** (Lowest fixed fee if PayPal Business KYC + US buyer card guest checkout verified). |
| **Dodo Payments** | Built specifically for Indian digital/AI/global creators; supports ebooks/digital products. Confirm specific bundle clearance in onboarding. | **$0/mo** + **4% + $0.40** (US cards, Apple/Google Pay). +1.5% non-US buyers; +3% PayPal/BNPL. Refund: **$1.00**; Chargeback: **$30.00**. | **Yes — Full Merchant of Record (MoR).** Handles US sales tax, EU VAT, global tax & chargebacks. | Payouts to India in INR with automated FIRA support; free payouts above $1,000 (~$5 fee below $1,000). | **Strong Backup Option** (Lowest headline fee; check lower-payout fee & ebook AUP acceptance). |
| **Paddle** | **High Rejection Risk:** AUP is engineered for SaaS/software; standalone ebook libraries without software typically fail domain/business review. | 5% + $0.50; ~2–3% FX spread. | Full MoR. | Monthly payout ($100 min), ~$15 international wire fee unless via Payoneer. | **Not Recommended** unless product evolves into a SaaS/software web app. |
| **Lemon Squeezy** | **Sunsetting:** Closed new store sign-ups **Nov 16, 2026**; ends processing **March 31, 2027**. Stripe Managed Payments migration does **not** support Indian entities. | N/A for new stores. | N/A. | N/A. | **Disqualified.** |
| **Stripe India / Razorpay Cross-Border** | Stripe India is **invite-only** and excludes individuals (registered entity + IEC needed for Amex/export). Razorpay allows open Indian entity onboarding + FIRA. | Gateway fees (~2%–4.3% + FX + GST) without MoR tax protection. | **NO MoR / No US Sales Tax Remittance.** Seller assumes US nexus/EU VAT risk. | INR settlement with FIRA. | **Not Recommended** for a ₹5,000 US-targeted solo launch. |

> **Mandatory India Compliance Note:** Under RBI / FEMA cross-border rules, Indian sellers receiving export proceeds via PayPal Business or MoRs must use a commercial export **RBI Purpose Code** (never personal codes like P1301/P1499), retain **FIRA / e-FIRC** advices from the receiving bank/PayPal, verify IEC requirements with a CA if scaling goods exports, and track Indian income tax / GST export LUT thresholds.

---

### 4.3 Contribution Margin & Break-Even CAC Model (Per Order, USD)

Assuming `$2.00` indie-author royalty reserve on `$9.99`/`$14.99` (`$2.50` on `$19.99` if blended, or `$0.00` if 100% Public Domain + Original Guides) and a conservative `5%` refund/FX-buffer allowance:

| Price Tier | Platform Path | Platform + Processing Fees | Est. FX / Fee GST Drag | Net Pre-Royalty Proceeds | Max CAC (100% PD/Original, 5% Refund Res.) | Max CAC (With $2.00–$2.50 Indie Royalty + 5% Res.) |
|---|---|---|---|---|---|---|
| **$9.99** | **Gumroad Direct** (10%+$0.50 + 2.9%+$0.30) | -$2.09 | ~$0.00* (or -$0.16 if 2% PayPal payout) | **$7.90** ($7.74 w/ 2%) | **$7.40** | **$5.40** |
| **$9.99** | **Payhip Free + PayPal India** (5% + 4.4%+$0.30 + 18% GST on PP + 3.5% FX) | -$1.24 | -$0.13 (GST) -$0.30 (FX) = -$0.43 | **$8.32** | **$7.82** | **$5.82** |
| **$9.99** | **Dodo Payments** (4%+$0.40 US Card) | -$0.80 | Est. ~$0.25 payout/FX alloc. | **$8.94** | **$8.44** | **$6.44** |
| **$14.99** | **Gumroad Direct** (10%+$0.50 + 2.9%+$0.30) | -$2.73 (`$1.50+$0.50+$0.73`) | ~$0.00* (or -$0.25 if 2% PayPal payout) | **$12.26** ($12.01 w/ 2%) | **$11.51** | **$9.51** |
| **$14.99** | **Payhip Free + PayPal India** (5% + 4.4%+$0.30 + 18% GST on PP + 3.5% FX) | -$1.71 | -$0.17 (GST) -$0.46 (FX) = -$0.63 | **$12.65** | **$11.90** | **$9.90** |
| **$14.99** | **Dodo Payments** (4%+$0.40 US Card) | -$1.00 | Est. ~$0.35 payout/FX alloc. | **$13.64** | **$12.89** | **$10.89** |
| **$19.99** | **Gumroad Direct** (10%+$0.50 + 2.9%+$0.30) | -$3.38 | ~$0.00* (or -$0.33 if 2% PayPal payout) | **$16.61** ($16.28 w/ 2%) | **$15.61** | **$13.11** (at $2.50 royalty) |
| **$19.99** | **Payhip Free + PayPal India** (5% + 4.4%+$0.30 + 18% GST on PP + 3.5% FX) | -$2.18 | -$0.21 (GST) -$0.62 (FX) = -$0.83 | **$16.98** | **$15.98** | **$13.48** (at $2.50 royalty) |
| **$19.99** | **Dodo Payments** (4%+$0.40 US Card) | -$1.20 | Est. ~$0.45 payout/FX alloc. | **$18.34** | **$17.34** | **$14.84** (at $2.50 royalty) |

*\*Note: Gumroad's USD-to-INR bank conversion rate on the sale date may carry an embedded bank FX spread of ~1–2% not itemized in gross USD proceeds.*

#### Meta Ads Profitability Check (2026 US Benchmarks)
- Verified US Meta Ads ranges: **CPM $15–$25**, **Link CTR 2.0%–3.5%**, **CPC $0.50–$1.20**, **Cold Landing Conversion 1.0%–3.0%** -> **Typical Cold CPA: $25.00–$45.00**.
- **Break-Even Math at $14.99:** To stay under a **$9.51–$10.89** break-even CPA at `$0.75` CPC, the landing page + checkout funnel must convert cold traffic at **≥ 7.0%–7.9%**—more than 2.5× the typical cold e-commerce average.
- **Strategic Recommendation:** Validate demand via **organic short-form + SEO** first; consider raising effective AOV via the **$19.99 Premium Tier** (original workbooks/trackers) or a two-step **free reading-roadmap lead magnet** before releasing the ₹1,500 ad reserve.

---

## 5. Dual-Jurisdiction Copyright & Rights Verification Audit (2026)

### Governing Legal Rules Verified December 7, 2026
1. **United States:** Works first published in the US **before January 1, 1931** are in the US public domain in 2026. Works published 1931–1963 required formal copyright renewal in their 28th year; unrenewed works fell into US public domain early, while renewed works enjoy 95 years from publication. Post-1978 works: author's lifetime + 70 years.
2. **India (Indian Copyright Act, 1957 — Section 22):** Literary copyright lasts **author's lifetime + 60 years**, counted from January 1 of the calendar year following the author's death (expiring December 31 of the 60th year). In **2026**, works by single authors who died **in or before 1965** are in the Indian public domain.
3. **Edition & Derivative Rule:** Even when a work is public domain, **modern translations, introductions, footnotes, illustrations, typography/scans, and cover designs carry separate copyrights**. Only verified pre-1931 source texts/translations (e.g., cleaned Project Gutenberg / Internet Archive scans stripped of modern annotations) can be cleared under Channel A.

### Title-by-Title Audit: Collection 01 — The Iconic 15
| # | Title | Author (Death Year) | Pub. Year | US Status (2026) | India Status (2026) | Dual-Jurisdiction Verdict | Sourcing Path |
|---|---|---|---|---|---|---|---|
| 1 | *Atomic Habits* | James Clear (Living) | 2018 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C (Long-term) / Replace for MVP |
| 2 | *The 48 Laws of Power* | Robert Greene (Living) | 1998 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace for MVP |
| 3 | *Rich Dad Poor Dad* | Robert Kiyosaki & S. Lechter (Living) | 1997 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace for MVP |
| 4 | *The Psychology of Money* | Morgan Housel (Living) | 2020 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace for MVP |
| 5 | *How to Win Friends and Influence People* | Dale Carnegie (d. 1955) | 1936 | **Copyrighted until Jan 1, 2032** (Renewed 1964) | Public Domain (since Jan 1, 2016) | **CROSS-BORDER TRAP — BLOCKED FOR US** | Cannot sell to US buyers without Simon & Schuster license |
| 6 | *Think and Grow Rich* | Napoleon Hill (d. 1970) | 1937 | Public Domain (unrenewed in 1965) | **Copyrighted until Jan 1, 2032** (`1971+60=2031`) | **CROSS-BORDER TRAP — BLOCKED IN INDIA** | Operator is in India; do NOT host/sell from India without local IP legal opinion |
| 7 | *The 7 Habits of Highly Effective People* | Stephen R. Covey (d. 2012) | 1989 | Copyrighted | Copyrighted (until 2073) | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 8 | *The Power of Now* | Eckhart Tolle (Living) | 1997 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 9 | *The Subtle Art of Not Giving a F*ck* | Mark Manson (Living) | 2016 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 10 | *Deep Work* | Cal Newport (Living) | 2016 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 11 | *Mindset* | Carol S. Dweck (Living) | 2006 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 12 | *Man's Search for Meaning* | Viktor E. Frankl (d. 1997) | 1946 / 1959 Eng. | Copyrighted | Copyrighted (until 2058) | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 13 | *The Power of Habit* | Charles Duhigg (Living) | 2012 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 14 | *The Four Agreements* | Don Miguel Ruiz (Living) | 1997 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 15 | *Can't Hurt Me* | David Goggins (Living) | 2018 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |

### Title-by-Title Audit: Collection 02 — The Hidden Shelf
| # | Title | Author / Translator | Pub. Year | US Status (2026) | India Status (2026) | Dual-Jurisdiction Verdict | Sourcing Path |
|---|---|---|---|---|---|---|---|
| 16 | *The Crowd: A Study of the Popular Mind* | Gustave Le Bon (d. 1931); 1896 Eng. trans. (anon.) | 1895 Fr / 1896 Eng | **Public Domain** (pre-1931) | **Public Domain** (d. 1931 -> PD 1992) | **CLEARABLE (Edition-Specific)** | Channel A: 1896 Fisher Unwin / PG #445 text only |
| 17 | *The Denial of Death* | Ernest Becker (d. 1974) | 1973 | Copyrighted (until 2068) | Copyrighted (until 2035) | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 18 | *The Elephant in the Brain* | K. Simler & R. Hanson (Living) | 2018 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel B (Indie/author outreach) or Replace |
| 19 | *The Scout Mindset* | Julia Galef (Living) | 2021 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 20 | *Mistakes Were Made (But Not by Me)* | C. Tavris & E. Aronson (Living) | 2007 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 21 | *The Righteous Mind* | Jonathan Haidt (Living) | 2012 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 22 | *Four Thousand Weeks* | Oliver Burkeman (Living) | 2021 | Copyrighted | Copyrighted | **BLOCKED (Unlicensed)** | Channel C / Replace |
| 23 | *The Art of Money Getting* | P. T. Barnum (d. 1891) | 1880 | **Public Domain** | **Public Domain** | **CLEARABLE (Edition-Specific)** | Channel A: Verified 1880 text only |
| 24 | *As a Man Thinketh* | James Allen (d. 1912) | 1903 | **Public Domain** | **Public Domain** | **CLEARABLE (Edition-Specific)** | Channel A: Verified 1903 text only |
| 25 | *How to Live on 24 Hours a Day* | Arnold Bennett (d. 1931) | 1908 | **Public Domain** | **Public Domain** (d. 1931 -> PD 1992) | **CLEARABLE (Edition-Specific)** | Channel A: Verified 1908 text only |
| 26 | *Self-Help* | Samuel Smiles (d. 1904) | 1859 | **Public Domain** | **Public Domain** | **CLEARABLE (Edition-Specific)** | Channel A: Verified 1859 text only |
| 27 | *Meditations* | Marcus Aurelius (d. 180 AD); Trans. George Long (d. 1879) | 1862 Eng. | **Public Domain** (Long trans.) | **Public Domain** (Long trans.) | **CLEARABLE (Translation-Specific!)** | Channel A: George Long / Casaubon ONLY (NEVER Hays/Hammond) |
| 28 | *The Enchiridion* | Epictetus (d. ~135 AD); Trans. E. Carter (d. 1806) / G. Long (d. 1879) / T.W. Higginson (d. 1911) | 1758 / 1877 / 1890 | **Public Domain** (pre-1931 trans.) | **Public Domain** | **CLEARABLE (Translation-Specific!)** | Channel A: Carter / Long / Higginson ONLY |
| 29 | *The Practice of the Presence of God* | Brother Lawrence (d. 1691); 1895 F. H. Revell Eng. trans. | 1895 Eng. (PG #13871) | **Public Domain** (1895 Revell) | **Public Domain** | **CLEARABLE (Translation-Specific!)** | Channel A: 1895 Fleming H. Revell text only |

### Alternative Public-Domain Candidates (Verified Dual-Jurisdiction Clearable)
| Title | Author (Death Year) | Pub. Year | US Status (2026) | India Status (2026) | Dual-Jurisdiction Verdict |
|---|---|---|---|---|---|
| *The Science of Getting Rich* | Wallace D. Wattles (d. 1911) | 1910 | Public Domain | Public Domain | **CLEARABLE** |
| *The Master Key System* | Charles F. Haanel (d. 1949) | 1912 / 1916 | Public Domain | Public Domain (`1950+60=2010`) | **CLEARABLE** |
| *The Game of Life and How to Play It* | Florence Scovel Shinn (d. 1940) | 1925 | Public Domain | Public Domain (`1941+60=2001`) | **CLEARABLE** |
| *The Power of Concentration* | Theron Q. Dumont / W. W. Atkinson (d. 1932) | 1918 | Public Domain | Public Domain (`1933+60=1993`) | **CLEARABLE** |

**Key Legal Conclusion:** Even counting every clearable classic above yields **12 Channel A titles** (`8` from *The Hidden Shelf* + `4` alternatives) and **`0` from *The Iconic 15*** under ₹5,000. Therefore, before checkout goes live, the owner must choose between:
1. Replacing modern copyrighted titles with **additional verified pre-1931 PD classics** (targeting ~20 Channel A titles) + **~9 Channel B indie-author rev-share partners** (20%–30% net bundle split); OR
2. Launching a **5–12 book curated MVP** + **original companion study guides/workbooks** first; OR
3. Keeping the public storefront in **Pre-Launch / Waitlist Preview mode** with zero downloadable files exposed until rights clearance is complete.

---

## 6. SEO, Search-Intent & Technical Architecture Findings

### US Search-Intent & Keyword Themes
- **High-Intent Commercial / Discovery Clusters:**
  - *Curated Personal-Growth Library:* `curated personal growth reading list`, `self-improvement digital library`, `curated ebook collection personal development`
  - *Value / Ownership Alternatives:* `one-time alternative to Blinkist`, `ebook bundle without subscription`, `DRM-free personal growth ebooks epub pdf`
  - *Pillar-Specific Long-Tail:* `stoic philosophy ebook collection epub`, `classic wealth mindset books pdf epub`, `personal growth reading roadmap and habit tracker`
- **Keyword Compliance Warning:** Never stuff modern trademarked bestseller titles or living author names into `<meta name="keywords">` or paid ad tags as bait if those books are not licensed for sale. Keep every page's metadata strictly truthful to the approved catalog.

### Technical Stack & 2026 SEO Standards
- **Recommended Stack:** **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 (CSS-first `@theme`)**, statically prerendered (SSG) for fast TTFB and zero server cost on Cloudflare Workers Static Assets (or Vercel).
- **Structured Data (2026 Google Search Central Updates):**
  - **FAQ Rich Results Retired May 7, 2026:** Google no longer displays expandable FAQ rich snippets in Search or reports `FAQPage` in Search Console. Keep clear, accessible FAQ markup (`<details>` / semantic sections) for users and AI citation parsing, without relying on FAQ rich snippet traffic.
  - **Priority JSON-LD Types:** `Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList`, and strictly factual `Product` / `Offer` (ONLY once exact confirmed USD price, availability, and real checkout exist; **zero** fake `AggregateRating` or `Review` schema).
- **Accessibility & Multi-Device Standards (WCAG 2.2 AA + Modern Web Guidance):**
  - Fluid `clamp()` typography (`rem` units, max ≤ 2.5× min for 200% zoom compliance per WCAG 1.4.4).
  - Reflow with zero horizontal overflow down to `320px` (WCAG 1.4.10); measure cap `60–72ch`.
  - Touch targets ≥ `44×44px` on `@media (pointer: coarse)` (WCAG 2.5.5 / 2.5.8).
  - `:focus-visible` outlines (`≥ 3:1` contrast, `scroll-padding-top` preventing sticky header overlap per WCAG 2.4.11).
  - Form validation using `:user-invalid` + synced `aria-invalid="false|true"` + dynamic `aria-describedby` + single polite `aria-live` announcer (preventing premature screen-reader errors on untouched fields).

---

## 7. Skills Discovery, Acquisition & Application Log

| Skill / Resource | Source | Status & Location | Key Guidance Applied |
|---|---|---|---|
| **`modern-web-guidance`** (`v2026`) | Installed Plugin (`modern-web-guidance-plugin`) via `npx modern-web-guidance@latest` | **Loaded & Retrieved (15 guides)** (`C:\Users\saavi\.gemini\config\plugins\modern-web-guidance-plugin\skills\modern-web-guidance\SKILL.md`) | Accessibility landmarks/ARIA, `:user-invalid` + live announcer forms, `css-layout` subgrid & container queries, `typography` `clamp()` & `text-wrap`, `color` forced-colors & 4.5:1/3:1 contrast, `performance` LCP/INP/CLS, `privacy` & `security` headers, `accordion` & `tabs` & swipe `navigation-drawer`. |
| **`web-design-guidelines`** (`v1.1.0`) | Installed via `npx skills add vercel-labs/agent-skills` (Gen: Safe, Socket: 0 alerts, Snyk: Low) | **Installed & Read** (`C:\Users\saavi\.gemini\config\skills\web-design-guidelines\SKILL.md` + `references/command.md`) | Focus-visible, touch-action, safe-area insets, tabular numerals, curly quotes/`…`, `Intl` formatting, anti-pattern checklist. |
| **`vercel-react-best-practices`** (`v1.0.0`) | Installed via `npx skills add vercel-labs/agent-skills` | **Installed & Read** (`C:\Users\saavi\.gemini\config\skills\vercel-react-best-practices\SKILL.md`) | Bundle optimization (no barrel bloat, `next/dynamic`), RSC serialization minimization, `content-visibility: auto`, passive listeners. |
| **`vercel-composition-patterns`** (`v1.0.0`) | Installed via `npx skills add vercel-labs/agent-skills` | **Installed & Read** (`C:\Users\saavi\.gemini\config\skills\vercel-composition-patterns\SKILL.md`) | Compound component patterns, avoiding boolean prop explosion, explicit component variants, React 19 patterns. |
| **`vercel-react-view-transitions`** (`v1.0.0`) | Installed via `npx skills add vercel-labs/agent-skills` | **Installed & Read** (`C:\Users\saavi\.gemini\config\skills\vercel-react-view-transitions\SKILL.md`) | Native `<ViewTransition>` with `prefers-reduced-motion` safety (applied gently where meaningful). |
| **`a11y-debugging`**, **`debug-optimize-lcp`**, **`chrome-devtools`** | Installed Plugin (`chrome-devtools-plugin`) | **Loaded & Read** (`C:\Users\saavi\.gemini\config\plugins\chrome-devtools-plugin\skills\...`) | Accessibility tree snapshot checks, tap-target/contrast/orphan-input JS audits, LCP subpart breakdown (`TTFB` / load delay / render delay). |
| **`web-perf`**, **`frameworks-on-cloudflare`**, **`nextjs-on-cloudflare`** | Installed Plugin (`cloudflare`) | **Loaded & Read** (`C:\Users\saavi\.gemini\config\plugins\cloudflare\skills\...`) | Core Web Vitals thresholds, Cloudflare Workers Static Assets deployment rules, vinext/Next.js guidance. |
| **GitHub-cloned `skills.sh` packages** (`pbakaus/impeccable`, `coreyhaines31/marketingskills`, `antfu/skills`, `currents-dev/playwright-best-practices-skill`, `vercel/next.js`, `anthropics/skills`) | Attempted via `npx skills add` | **Restricted by Runtime TLS (`schannel: SEC_E_UNTRUSTED_ROOT 0x80090325`)** | Documented transparently per `PROMPT.md` Rule 3. Equivalent official documentation for Next.js 16, Tailwind CSS v4, Google Search Central (2026), WCAG 2.2 AA, Vitest, and Playwright retrieved via live web research and applied directly. |

---

## 8. Primary Source References (Checked December 7, 2026)

- **Payment Processors & India Compliance:**
  - Gumroad Fees & Tax/MoR: `https://gumroad.com/pricing`, `https://help.gumroad.com` (via search results Dec 7, 2026)
  - Payhip Pricing, PayU Setup & US Marketplace Facilitator Rules: `https://payhip.com/pricing`, `https://help.payhip.com`
  - Lemon Squeezy Wind-Down (Nov 16, 2026 signup freeze / March 31, 2027 shutdown) & Paddle Acceptable Use Policy: `https://www.paddle.com/legal/acceptable-use-policy`, `https://dodopayments.com`
  - Stripe India Invite-Only & Cross-Border Export Rules: `https://stripe.com/in` / Stripe Docs; RBI Purpose Codes & PayPal India fees (`4.4% + $0.30 + 18% GST + 3–4% FX`).
  - USD/INR Exchange Rate (Dec 7, 2026): ~₹92.72–₹93.00 (`mtfxgroup.com`, `longforecast.com`).
  - Domain Pricing (Dec 7, 2026): Cloudflare Registrar ($11.17 `.com`), Porkbun ($11.08 `.com`).
- **Copyright & Public Domain Verification:**
  - US Copyright Term & 2026 Pre-1931 Public Domain Entry (`1930` works entered Jan 1, 2026); 1936/1937 US renewal verification (*How to Win Friends* renewed 1964; *Think and Grow Rich* unrenewed 1965).
  - Indian Copyright Act, 1957 — Section 22 (`copyright.gov.in`): Lifetime + 60 years from Jan 1 following author death year.
  - Project Gutenberg editions & translator death dates: *The Crowd* 1896 anon. trans. (PG #445); *Meditations* George Long d. 1879; *Enchiridion* Elizabeth Carter d. 1806 / George Long d. 1879; *Practice of the Presence of God* 1895 Revell trans. (PG #13871).
- **Web Standards, SEO & Performance:**
  - Google Search Central 2026 Structured Data Updates (May 7, 2026 retirement of FAQ rich results; Product/Offer/Book specs).
  - WCAG 2.2 Level AA, Next.js 16 App Router, Tailwind CSS v4, Vitest, Playwright official docs.

---

## 9. Owner Integration Findings (Added December 7, 2026)

1. **180 Pay (`https://developer.180core.cloud/docs?section=overview`):**
   - **Architecture:** Orchestration layer routing Domestic INR through **Razorpay** and Global USD through **Stripe**, with Dynamic PPP (135+ currencies).
   - **Integration Endpoints Inspected:**
     - Server session creation: `POST https://api.180core.cloud/api/v1/checkout/sessions` (requires `client_id` + `client_secret` on backend only).
     - Session status check: `GET https://api.180core.cloud/api/v1/checkout/sessions/:id/status`.
     - Client checkout UI: `https://pay.vaishora.com/sdk/v1/180-core-sdk.min.js` (`window.OneEighty.pay.checkout({ sessionId, uxMode: "bottom_sheet", ... })` or `<one-eighty-pay-button>`).
     - Webhook signature: `X-180-Signature` HMAC SHA-256 verified against raw request body using `crypto.timingSafeEqual`.
   - **Critical Risk / Owner Checks:** Because 180 Pay orchestrates connected **Stripe/Razorpay** merchant accounts (rather than acting as a standalone Merchant of Record), the owner must confirm USD cross-border settlement eligibility on their connected Stripe account and US sales tax handling—AND rotate the credentials shared in chat before live production deployment.
2. **180 Traffic Director Forms (`s5nzh2c2zy`):**
   - **Inspected Endpoints:** `https://www.180trafficdirector.pro/form-embed.js` currently returns HTTP **404**; `GET https://api.180trafficdirector.pro/api/public/forms/s5nzh2c2zy` and `/f/s5nzh2c2zy?embed=true` return HTTP **200**, and submissions post to `POST https://api.180trafficdirector.pro/api/public/forms/s5nzh2c2zy/submit` (`{ values, referrer }`).
   - **Field Schema Alert:** Form `s5nzh2c2zy` currently enforces B2B agency fields (`Full Name` required, `Work Email` required, **`Phone Number` required ≥10 digits**, `Company Name`, `Estimated Budget ($)`, `Project Details / Inquiry`). Before live Phase 4 wiring, the owner should adjust `s5nzh2c2zy` fields to match bookstore contact/waitlist fields (e.g., making Phone optional and adding Subject/Inquiry Reason), or we will map fields cleanly with explicit validation.
3. **Google Drive Bundle Delivery:**
   - No Drive URL has been supplied yet. Must remain strictly behind server-side `180 Pay` payment verification AND `rights-guard.ts` (`status === "approved"`), containing **only** dual-jurisdiction cleared ebooks and original companion guides.
