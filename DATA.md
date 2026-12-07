# DATA.md — Business, Product, Brand & Legal Source of Truth
## Project: The Better You Library

> **How to use this file:** This document is the single source of truth synthesized from the business owner's planning notes (`data.txt` and `business data.txt`) and project requirements.
> Every fact below is tagged with its verification status:
> - **`[CONFIRMED]`** — Explicitly stated as an intended requirement by the business owner.
> - **`[HYPOTHESIS]`** — Proposed concept, pricing, or market assumption requiring validation or owner sign-off.
> - **`[NEEDS_VERIFICATION]`** — Legal, copyright, or platform feasibility item that MUST be verified against primary sources before launch.
> - **`[MISSING_OWNER_INPUT]`** — Required business detail not yet provided; **never invent or guess this value**.

---

## 1. Executive Business Overview

- **Working Brand Name:** `The Better You Library` `[HYPOTHESIS]`
  - *Alternative brand candidates mentioned in owner notes:* `The Growth Library`, `BetterMind Books` (confirm domain & trademark clearance before locking).
- **Working Product Name:** `The Better You Library — The Iconic 15 + The Hidden Shelf` `[HYPOTHESIS]`
  - *Earlier working title:* `The Better You — Complete Library` / `The Better You — 29 Essential Reads`.
- **Working Taglines:** `[HYPOTHESIS]`
  - *"A better life begins with a better read."*
  - *"29 Books. One Better You."*
  - *"15 iconic reads. 14 overlooked discoveries. One library."*
- **Core Brand Hook:** *"Some books entertain you. Others change the questions you ask."* `[HYPOTHESIS]`
- **Core Customer Promise:** *"Build better habits, develop confidence, improve your mindset, understand money, strengthen relationships and become more productive — all through one curated digital library."* `[HYPOTHESIS]`
- **Business Model:** Curated digital personal-growth ebook library and companion reading system — explicitly positioned **against** low-quality "1,000+ random PDF mega-bundles." `[CONFIRMED]`
- **Preferred Product Experience:** Hybrid digital library — clean downloadable **PDF + EPUB** files combined with an intuitive, mobile-friendly digital library browsing and reading-guidance experience. `[CONFIRMED]`
- **Operator / Seller Location:** India `[CONFIRMED]`
- **Primary Target Market:** United States (US adults, US English spelling, USD `$` pricing) `[CONFIRMED]`
- **Initial Validation Budget Ceiling:** Maximum **₹5,000 INR** (`~$60 USD` approx., verify live rate) `[CONFIRMED]`
- **Planned Acquisition Channels:** Organic short-form content & direct audience validation first; controlled Meta Ads (Facebook & Instagram) in the US only after product legality, checkout, and demand signals are validated. `[CONFIRMED]`
- **Primary Short-Term Objective:** Validate willingness to pay and build a legally sound, high-trust digital reading brand without overspending on upfront licensing or unprofitable ad spend. `[CONFIRMED]`

---

## 2. Brand Identity, Voice & Visual Direction

### Brand Personality
- Editorial, intelligent, calm, and thoughtful (closer to a modern independent publisher or curated reading journal than an aggressive "internet marketing funnel"). `[CONFIRMED]`
- Trustworthy, transparent about licensing and inclusions, and discovery-led. `[CONFIRMED]`

### Copywriting & Claims Rules
1. Use **US English** spelling and **USD (`$`)** currency formatting for the primary US storefront. `[CONFIRMED]`
2. **NO exaggerated outcomes:** Never promise guaranteed wealth, guaranteed career success, or medical/mental-health cures. `[CONFIRMED]`
3. **NO false "banned book" claims:** Never claim *The Hidden Shelf* titles are "banned," "censored," "forbidden," or "suppressed." Position them accurately as overlooked, unconventional, philosophical, or less-mainstream high-value reads. `[CONFIRMED]`
4. **NO fake scarcity or fake social proof:** No countdown timers, fabricated review scores, invented customer counts, or crossed-out artificial anchor prices. `[CONFIRMED]`

### Visual Identity & Color Direction
- **Primary Brand Palette Direction (from `data.txt`):** `[HYPOTHESIS]`
  - **Forest Green** — Heritage editorial primary color (calm authority, depth, curation)
  - **Warm Ivory** — Primary paper-like reading surface (warmth, zero harsh glare)
  - **Muted Gold** — Restrained accent color (collection badges, editorial rules, subtle highlights)
  - **Charcoal** — Primary reading ink (crisp legibility)
- **Supporting Neutral Hypothesis (from `business data.txt`):** `[HYPOTHESIS]`
  - Deep Slate / Ink variant noted as `#172033`, Warm Paper `#F7F5F0`, Muted Slate `#667085`, Muted Gold `#B58A4A`, Soft Border `#E6E2DA`, Elevated White Surface `#FFFFFF`.
- **Directive for Design Phase:** Reconcile these into one unified token sheet in `docs/DESIGN.md` and `docs/DESIGN_TOKENS.md` anchoring on **Forest Green** + **Warm Ivory (`#F7F5F0`)** + **Muted Gold (`#B58A4A`)** + **Charcoal**, paired with warm hairline borders (`#E6E2DA`) and muted slate secondary text—with every pair verified to pass **WCAG 2.2 AA** contrast ratios (`>= 4.5:1` for body text, `>= 3:1` for large headings/UI components).

### Visual & Image Assets Inventory
- **Current Workspace Audit:** Only `data.txt` and `business data.txt` were present at handoff; **no local image files (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`) or logo files exist yet**. `[CONFIRMED]`
- **Visual Concepts Requested in `data.txt`:** `[HYPOTHESIS]`
  1. *Transformation / Growth Visual:* Person reading comfortably on a tablet with the curated library layout visible.
  2. *Multi-Device Convenience Visual:* Phone, tablet, and laptop displaying the responsive library seamlessly across devices.
  3. *Value / Structure Visual:* Visual diagram or editorial showcase connecting the six personal-growth themes around the library collection.
  4. *Collection Showcases:* Distinct visual framing for **Collection 01: The Iconic 15** and **Collection 02: The Hidden Shelf**.
- **Strict IP Rule for Imagery:**
  - If the owner adds reference or product images into the workspace later, inspect every image directly before using it.
  - **NEVER** scrape, hotlink, or copy copyrighted publisher book covers without written license.
  - **NEVER** generate deceptive fake book covers that mimic trademarked publisher editions.
  - Use bespoke editorial typography cards, abstract geometric book/shelf compositions, verified public-domain/CC0 imagery, or clean device-frame UI previews created originally for the brand.

---

## 3. Product Architecture & 29-Book Shortlist

### Critical Legal Status Warning `[NEEDS_VERIFICATION]`
> **Every single book listed below currently has status `draft` / `rights_review`.**
> Buying a retail Kindle, EPUB, PDF, or paperback copy does **NOT** grant commercial resale or bundling rights.
> The website **must NOT** offer any title for paid download or expose downloadable files unless its rights record is verified and marked `approved`.

### Dual Collection Structure (`The Complete 29` Hypothesis)

#### Collection 01: THE ICONIC 15
*Positioning:* *"The books that shaped modern personal development. Master the fundamentals."* — `15 books · Habits · Money · Success · Mindset`

| # | Book Title | Author | Primary Subject | Preliminary Rights Flag `[NEEDS_VERIFICATION]` |
|---|---|---|---|---|
| 1 | *Atomic Habits* | James Clear | Habits & discipline | Modern copyright — requires publisher/author license |
| 2 | *The 48 Laws of Power* | Robert Greene | Power & influence | Modern copyright — requires publisher/author license |
| 3 | *Rich Dad Poor Dad* | Robert T. Kiyosaki | Financial thinking | Modern copyright — requires publisher/author license |
| 4 | *The Psychology of Money* | Morgan Housel | Money psychology | Modern copyright — requires publisher/author license |
| 5 | *How to Win Friends and Influence People* | Dale Carnegie | Social skills | Copyrighted (1936+) — verify edition & territory |
| 6 | *Think and Grow Rich* | Napoleon Hill | Success mindset | Verify exact 1937/renewal status in US & India |
| 7 | *The 7 Habits of Highly Effective People* | Stephen R. Covey | Personal effectiveness | Modern copyright — requires publisher/author license |
| 8 | *The Power of Now* | Eckhart Tolle | Mindfulness | Modern copyright — requires publisher/author license |
| 9 | *The Subtle Art of Not Giving a F*ck* | Mark Manson | Priorities & perspective | Modern copyright — requires publisher/author license |
| 10 | *Deep Work* | Cal Newport | Focus & productivity | Modern copyright — requires publisher/author license |
| 11 | *Mindset* | Carol S. Dweck | Growth mindset | Modern copyright — requires publisher/author license |
| 12 | *Man's Search for Meaning* | Viktor E. Frankl | Purpose & resilience | Modern copyright — requires publisher/author license |
| 13 | *The Power of Habit* | Charles Duhigg | Behavior & habits | Modern copyright — requires publisher/author license |
| 14 | *The Four Agreements* | Don Miguel Ruiz | Personal philosophy | Modern copyright — requires publisher/author license |
| 15 | *Can't Hurt Me* | David Goggins | Mental resilience | Modern copyright — requires publisher/author license |

#### Collection 02: THE HIDDEN SHELF
*Positioning:* *"Unconventional ideas. Overlooked classics. Deeper thinking. Explore beyond the obvious."* — `14 books · Psychology · Philosophy · Human nature · Self-mastery`

| # | Book Title | Author | Editorial Rationale | Preliminary Rights Flag `[NEEDS_VERIFICATION]` |
|---|---|---|---|---|
| 16 | *The Crowd: A Study of the Popular Mind* | Gustave Le Bon | Collective behavior & crowd psychology | Classic (1895) — verify specific English translation copyright |
| 17 | *The Denial of Death* | Ernest Becker | Mortality & hidden motives behind behavior | Modern copyright (1973) — requires license |
| 18 | *The Elephant in the Brain* | Kevin Simler & Robin Hanson | Hidden motives in everyday human behavior | Modern copyright (2018) — requires license |
| 19 | *The Scout Mindset* | Julia Galef | Clear thinking vs. motivated reasoning | Modern copyright (2021) — requires license |
| 20 | *Mistakes Were Made (But Not by Me)* | Carol Tavris & Elliot Aronson | Self-justification & blind spots | Modern copyright (2007) — requires license |
| 21 | *The Righteous Mind* | Jonathan Haidt | Moral psychology & disagreement | Modern copyright (2012) — requires license |
| 22 | *Four Thousand Weeks* | Oliver Burkeman | Time, limits & intentional living | Modern copyright (2021) — requires license |
| 23 | *The Art of Money Getting* | P. T. Barnum | Classic financial & business principles | Classic (1880) — verify clean PD source text |
| 24 | *As a Man Thinketh* | James Allen | Thoughts, habits & character | Classic (1903) — verify clean PD source text (US & India) |
| 25 | *How to Live on 24 Hours a Day* | Arnold Bennett | Everyday time mastery | Classic (1908) — verify clean PD source text (US & India) |
| 26 | *Self-Help* | Samuel Smiles | Character, perseverance & self-education | Classic (1859) — verify clean PD source text |
| 27 | *Meditations* | Marcus Aurelius | Stoic emotional discipline | Ancient work — **must verify PD translation** (e.g., George Long / Casaubon, NOT modern copyrighted translations) |
| 28 | *The Enchiridion* | Epictetus | Control, acceptance & inner freedom | Ancient work — **must verify PD translation** |
| 29 | *The Practice of the Presence of God* | Brother Lawrence | Attention, calm & everyday mindfulness | Historic work — **must verify PD translation** |

#### Alternative Public-Domain Candidates (Shortlist for Channel A Legal Launch) `[HYPOTHESIS]`
Should the owner launch first with 100% cleared public-domain classics + independent author licenses before seeking major-publisher rights, `data.txt` identified these additional public-domain research candidates to verify:
- *The Science of Getting Rich* — Wallace D. Wattles (1910)
- *The Master Key System* — Charles F. Haanel (1912)
- *The Game of Life and How to Play It* — Florence Scovel Shinn (1925)
- *The Power of Concentration* — Theron Q. Dumont (1918)

### Six Thematic Categories (Curriculum Organization) `[HYPOTHESIS]`
1. **Mindset & Personal Growth** (5 books): Self-awareness, Personal development, Positive thinking, Building self-confidence, Emotional resilience.
2. **Productivity & Discipline** (5 books): Habit building, Time management, Focus, Overcoming procrastination, Goal setting.
3. **Money & Financial Literacy** (5 books): Financial discipline, Saving money, Budgeting, Investing fundamentals, Understanding wealth.
4. **Relationships & Communication** (5 books): Communication, Understanding people, Social confidence, Relationship skills, Emotional intelligence.
5. **Career & Success** (5 books): Leadership, Entrepreneurship, Decision-making, Problem-solving, Professional development.
6. **Mindfulness & Wellbeing** (4 books): Mindfulness, Stress management, Gratitude, Work-life balance.

### Proposed Original Value-Add Companion Assets `[HYPOTHESIS — Pending Creation & Owner Approval]`
To differentiate from cheap file dumps, the complete package aims to include original, business-authored companions:
- **29 One-Page Original Editorial Guides** (1 per book):
  1. What this book is about
  2. Why someone might read it
  3. Five key concepts (original commentary, not copied summaries)
  4. Practical everyday application
  5. Suggested reading time
- **1 Book Reading Tracker**
- **1 30-Day Personal Growth Planner**
- **1 Daily Habit Tracker**
- **1 Goal-Setting Workbook**
- **1 Digital Reading Checklist & Personal Reading Roadmap / Progress View**

---

## 4. Legal Sourcing Strategy & Rights Register Schema `[NEEDS_VERIFICATION]`

### Three-Channel Sourcing Roadmap (from `data.txt`)
1. **Channel A — Verified Public-Domain Works (Target: ~20 books):**
   - Candidate archives: Project Gutenberg, Internet Archive, Library of Congress.
   - Dual-jurisdiction check required (India operator selling to US buyers):
     - US: Qualifying works published before January 1, 1931 enter US public domain in 2026 (verify exact work, renewal status, and edition).
     - India: General literary term under Indian Copyright Act (Section 22) is author's lifetime + 60 years.
     - Verify text, translation, foreword, annotations, illustrations, and cover independently—never use modern copyrighted translations or covers.
2. **Channel B — Independent Author Partnerships (Target: ~9 books):**
   - Non-exclusive digital bundle licenses from indie authors/small presses via revenue-share (proposed 20%–30% net bundle revenue split) instead of prohibitive upfront cash fees.
3. **Channel C — Direct Publisher Licensing (Long-term Expansion):**
   - Approach major publishers with proof of sales traction for bundle-specific rights.

### Mandatory Per-Title Rights Data Model
Every book record in `src/data/` must carry:
```ts
status: "draft" | "rights_review" | "approved" | "blocked"
```
With fields: `id`, `slug`, `title`, `author`, `collection` (`iconic-15` | `hidden-shelf`), `category`, `edition`, `publication_year`, `territories`, `rights_basis` (`public_domain` | `written_license` | `original_work` | `not_cleared`), `licence_evidence`, `formats_allowed`, `bundle_allowed`, `cover_rights`, `marketing_excerpt_rights`, `reviewed_by`, `reviewed_at`, `status`.

---

## 5. Pricing, Budget, Costs & Unit Economics ("Business & Financial Details")

### Pricing Tiers to Validate `[HYPOTHESIS]`
| Offer Tier | Proposed Price | Notes |
|---|---|---|
| **Introductory Launch Offer** | **USD $9.99** | Proposed hypothesis for first 50 buyers (never fake countdowns or crossed-out retail anchor claims) |
| **Standard Library** | **USD $14.99** | Owner's preferred baseline anchor price |
| **Premium Library + Workbooks** | **USD $19.99** | Includes original companion workbooks/planners |

### Initial Lean Budget Ceiling (₹5,000 INR Max) `[CONFIRMED CONSTRAINT]`
| Budget Line Item | Allocation (INR) | Notes |
|---|---|---|
| Custom Domain (optional until validated) | ₹900 | Verify trademark/name first |
| Ebook Formatting & File QA | ₹500 | EPUB/PDF layout consistency |
| Brand & Creative Assets | ₹0 | Built in-house / open-source tooling |
| Website & Store Hosting | ₹0 | Free tier static/edge hosting (e.g., Vercel/Cloudflare Pages free tier) or Payhip free plan |
| Initial Meta Ads Validation Reserve | ₹1,500 | Held back until organic validation shows demand |
| Contingency & Live Payment Testing | ₹2,100 | Test orders, currency/payout checks |
| **Total Capital Ceiling** | **₹5,000** | Do NOT introduce paid SaaS subscriptions without explicit approval |

### Illustrative Unit Economics (Benchmark at $14.99 USD) `[HYPOTHESIS — Verify Live 2026 Processor Fees]`
From `data.txt` (using illustrative Gumroad direct-sale benchmark; research phase must check current 2026 Payhip, Gumroad, Lemon Squeezy, Paddle, and Stripe/Razorpay export rules for India):
- Gross Sale Price: `$14.99`
- Illustrative Platform Fee (10%): `-$1.50`
- Illustrative Fixed Fee: `-$0.50`
- Illustrative Card Processing (~2.9% + $0.30): `-$0.74`
- **Estimated Pre-Royalty Proceeds:** `~$12.26`
- Subtract hypothetical ~$2.00 author revenue-share/royalty allocation → **`~$10.26` maximum allowable Customer Acquisition Cost (CAC)** before refunds, chargebacks, PayPal/FX payout fees (e.g., Gumroad's documented 2% PayPal payout fee for India accounts), and taxes.
- **Payment Eligibility Warning for India Operator `[NEEDS_VERIFICATION]`:**
  - Verify whether Gumroad, Payhip (PayU currency matching constraint noted in `data.txt`), Paddle, or Lemon Squeezy currently support Indian individual/sole-proprietor onboarding, USD checkout, Merchant-of-Record US sales tax handling, and INR bank/PayPal payouts without hidden blockers.

---

## 6. Target Audience, Competitors & Marketing Continuity

### Competitive Landscape `[CONFIRMED INSIGHT]`
- Marketplaces (e.g., Etsy) are saturated with 170 to 1,400+ generic self-help PDF mega-bundles priced at $1–$4.
- **Strategic Imperative:** The website must win on **trust, editorial curation, design quality, structured reading paths, original companion guides, and verified legality**—not sheer volume.

### Target Reader Segments `[HYPOTHESIS]`
- US adults (initial test hypothesis: ages 25–44) seeking structured self-improvement without decision paralysis.
- Habit & productivity builders, behavioral psychology readers, personal finance beginners, stoic/philosophy readers, and digital-journal/planner users.

### Meta Ads Creative-to-Landing-Page Alignment `[HYPOTHESIS]`
If Meta Ads are later launched, landing page messaging should align seamlessly with the three core angles:
1. **Transformation Angle:** *"Your next chapter starts with what you read today."* / *"A little reading today. A different perspective tomorrow."*
2. **Multi-Device Convenience Angle:** *"29 carefully selected personal-growth ebooks. One digital library. Read wherever life takes you."*
3. **Structured Value Angle:** *"One library. Six areas of personal growth. Start building better habits today."*

### 30-Day Execution Roadmap (Business Context) `[HYPOTHESIS]`
- **Days 1–5:** Legal sourcing & rights audit (public domain + indie author outreach).
- **Days 6–10:** File preparation (consistent PDF/EPUB formatting, original companion guides, proofreading).
- **Days 11–15:** Payment eligibility verification, storefront/website build, end-to-end test purchase & delivery QA.
- **Days 16–20:** Organic content validation (short-form reading excerpts, category recommendations).
- **Days 21–25:** Conversion & funnel analysis (visits, checkout drop-off, real buyer feedback).
- **Days 26–30:** Paid Meta Ads decision (release ₹1,500 test reserve ONLY if organic demand validates).

---

## 7. Required Website Architecture & Feature Specifications

### Target Devices & Automatic Adaptability `[CONFIRMED]`
The website must automatically adapt across:
- **Small Mobile:** `320px – 375px`
- **Standard/Large Mobile:** `390px – 430px`
- **Tablet (Portrait & Landscape):** `768px – 1024px`
- **Laptop:** `1280px – 1440px`
- **Desktop / Ultrawide PC:** `1600px – 2560px+`

### Core Site Map & Required Pages
1. **Home (`/`)** — Editorial hero, verifiable value/trust strip, *The Iconic 15* showcase, *The Hidden Shelf* showcase, 6 thematic categories explorer, What's included breakdown, How digital delivery works (PDF + EPUB), Editorial preview sample (only legally cleared/original work), Why Curated vs Mega-Bundles, Practical FAQ, Final CTA, Footer.
2. **Library Explorer (`/library`)** — Interactive browsing by Collection (*The Iconic 15* vs *The Hidden Shelf*), by the 6 Themes, search/filter controls, and transparent rights/availability badge per book.
3. **Bundle / Offer Detail (`/bundle`)** — Exact scope, formats, device compatibility (Kindle, Apple Books, Kobo, Phone, Tablet, Desktop), pricing tier clarity, refund/delivery terms, safe checkout integration boundary (or waitlist if owner approves before payment live).
4. **About & Editorial Philosophy (`/about`)** — Curation criteria, dual-collection rationale, honest mission (zero invented founder bios or fake team credentials).
5. **Contact (`/contact`)** — Interactive inquiry form powered by the Gmail auto-compose specification below.
6. **FAQ (`/faq`)** — Answers to confirmed product, format, device, licensing, and refund questions (flagging unconfirmed policy items transparently).
7. **Draft Legal & Trust Pages:**
   - `/terms` (Terms of Service — draft)
   - `/privacy` (Privacy Policy — draft)
   - `/refund-policy` (Refund & Cancellation Policy — draft)
   - `/delivery-policy` (Digital Delivery Policy — draft)
   - `/copyright` (Copyright, Licensing & DMCA/Takedown Contact — draft)

### Contact Form Specification — Gmail Auto-Open on Submit `[CONFIRMED]`
- **Required Fields:**
  1. Full Name
  2. Email Address
  3. Subject / Inquiry Reason (e.g., *Bundle & Formats Question*, *Author Licensing / Partnership*, *Order or Download Support*, *Copyright / Rights Inquiry*, *General Question*)
  4. Message
- **Submission Behavior:**
  1. Validate all fields client-side with accessible inline validation messages.
  2. Upon valid submit, build a properly URL-encoded **Gmail Web Compose URL**:
     `https://mail.google.com/mail/?view=cm&fs=1&to={SUPPORT_EMAIL}&su={ENCODED_SUBJECT}&body={ENCODED_BODY}`
  3. Automatically trigger opening Gmail in a new tab/window (`window.open(..., "_blank", "noopener,noreferrer")`).
  4. Display an honest confirmation card explaining: *"Your prefilled message has opened in Gmail. Please review it and click **Send** inside Gmail to deliver your note."* (Never claim the site sent the email in the background.)
  5. **Resilience Fallback:** If a browser blocks the popup—or the user prefers their native phone/desktop mail app—display an explicit fallback box inside the success state with:
     - Direct clickable **"Open Gmail Compose"** button
     - Direct **`mailto:`** fallback button
     - **"Copy Message Summary"** one-click clipboard action so zero typed input is ever lost.
- **Support Email Configuration:** Loaded strictly from a single centralized configuration / environment constant (`NEXT_PUBLIC_SUPPORT_EMAIL` or `siteConfig.supportEmail`). Until the owner provides the real email, keep a non-production `[MISSING_OWNER_INPUT]` guard so no guessed email is shipped live.

---

## 8. Open Owner Questions & Missing Facts `[MISSING_OWNER_INPUT]`

The coding agent MUST surface these in Phase 0 and NEVER fabricate answers:

1. **Exact customer-support email address** for the Gmail compose recipient and footer.
2. **Legal business or sole-proprietor name** to display on policy/footer pages.
3. **Public business mailing/registered address** (if required by payment provider or US/India disclosures).
4. **Confirmed brand name & domain** (`The Better You Library` vs alternatives; exact domain URL).
5. **Logo, favicon, and real visual/mockup images** (if any exist offline outside the initial text files).
6. **Launch catalog scope:** Launching all 29 books vs. a 5-book or 20-book public-domain + indie-licensed MVP after rights review.
7. **Verified rights status & evidence** for every single title (Channels A & B).
8. **Product format scope:** Complete legally cleared ebooks, original companion guides/workbooks only, or hybrid bundle.
9. **Confirmed payment provider** verified for India-to-US USD checkout (Paddle, Lemon Squeezy, Payhip, Gumroad, Stripe/Razorpay) + Merchant credentials.
10. **Confirmed digital delivery pipeline** (e.g., Payhip/Gumroad hosted download, S3/R2 signed expiring links, or web reader portal) + access duration (permanent vs time-limited).
11. **Final confirmed USD price & tiers** ($9.99 launch vs $14.99 standard vs $19.99 premium).
12. **Refund & cancellation policy** (e.g., 7-day / 14-day troubleshooting or no-refund digital policy compliant with payment provider rules).
13. **Privacy policy & analytics/pixel consent:** Whether Google Analytics, Meta Pixel, or cookie banners are approved for Phase 4+.
14. **Pre-launch waitlist CTA:** Whether visitors should see a waitlist/notify form if checkout isn't live yet.
15. **Editorial blog / SEO articles section:** Whether to include an `/articles` or `/guides` content hub at launch or Phase 2+.
