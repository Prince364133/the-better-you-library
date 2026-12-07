# UI_UX.md — Detailed UX Specification & Adaptive Wireframes
## Project: The Better You Library

> **Governance Rule:** Every layout, surface, color token, typography choice, spacing rhythm, and interactive state in this document is strictly governed by `docs/DESIGN.md` and `docs/DESIGN_TOKENS.md`.

---

## 1. Information Architecture & Sitemap

```text
The Better You Library (/)
├── /                        Home (Editorial Storefront Landing)
├── /library                 Library Explorer (The Iconic 15 + The Hidden Shelf + Themes + Rights Ledger)
├── /bundle                  Offer & Editions Detail (Formats, Compatibility, Tiers, Checkout/Waitlist Boundary)
├── /about                   Editorial Philosophy & Curation Standards
├── /faq                     Practical Reader & Licensing FAQ
├── /contact                 Contact & Lead Form (Gmail Compose + 180 Traffic Director + Fallbacks)
├── /checkout/success        Post-Payment Verified Drive Delivery (noindex, server-gated)
└── Legal & Policy Drafts (Footer Utility Cluster — [MISSING_OWNER_INPUT] clearly flagged)
    ├── /terms               Terms of Service (Draft)
    ├── /privacy             Privacy Policy (Draft)
    ├── /refund-policy       Refund & Cancellation Policy (Draft)
    ├── /delivery-policy     Digital Delivery Policy (Draft)
    └── /copyright           Copyright, Licensing & DMCA/Takedown Contact (Draft)
```

### Global Navigation Shell
- **Skip Link:** First focusable node (`Skip to main content` -> `#main-content`, visually hidden until `:focus-visible`).
- **Sticky Compact Header (`height: 72px`, Warm Ivory `#F7F5F0` with `1px solid #E6E2DA` bottom hairline):**
  - Left: Wordmark + geometric open-book/spine SVG seal (`The Better You Library`).
  - Center/Right Desktop (`>= 1024px`): 5 primary nav links (`Library`, `What's Included`, `About`, `FAQ`, `Contact`) + 1 Forest Green primary CTA (`Explore the Bundle` -> `/bundle`).
  - Mobile/Tablet (`< 1024px`): Wordmark + compact CTA (`Explore` or Drawer trigger) + accessible **Menu Button** (`aria-expanded`, `aria-controls="mobile-nav-drawer"`) opening a native `<dialog>` swipe/Escape-dismissible drawer (`navigation-drawer` pattern).
- **Editorial Footer (`#172033` Charcoal or `#EFECE4` Secondary Paper — using `#EFECE4` Secondary Paper with `#172033` Ink & `#1B4332` links for serene paper continuity):**
  - Brand summary + factual positioning note (no fake awards or claims).
  - 3 organized link columns: *Explore* (`/library`, `/bundle`, `/about`, `/faq`), *Support* (`/contact` + centralized support email status), *Legal Drafts* (`/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/copyright`).
  - Bottom disclosure bar: Jurisdiction notice (India-operated storefront serving US readers; pending entity details cleanly noted).

---

## 2. End-to-End User Journeys

1. **Meta Ad / Organic Discovery -> Evaluation -> Bundle (`/` -> `/library` -> `/bundle`):**
   - Visitor arrives via Meta Ad Angle 1/2/3 or organic short-form post -> Hero immediately answers *what it is, formats (`PDF + EPUB`), and dual collections* -> Scans Verifiable Facts strip & *Iconic 15* / *Hidden Shelf* contrast -> Clicks `Browse the 29-Title Shortlist` (`/library`) or `See Offer & Formats` (`/bundle`).
2. **Library Discovery & Rights Transparency (`/library`):**
   - Switches tabs (`All (29+)` / `Collection 01: The Iconic 15` / `Collection 02: The Hidden Shelf` / `Public-Domain Shortlist`) -> Filters by one of 6 growth themes -> Searches by title/author -> Inspects original editorial summary, 5 thematic takeaways, and transparent `RightsBadge` (`Verified Classic` vs `Rights Review` vs `Territory Restricted`).
3. **Offer Evaluation -> 180 Pay Checkout / Pre-Launch Boundary (`/bundle` -> `/checkout/success`):**
   - Evaluates exact confirmed/proposed SKU contents, device setup (`Kindle`, `Apple Books`, `Kobo`, `Phone/Tablet/PC`), and pricing tier ->
     - *If `canActivateLiveCheckout()` is `false` (initial build state):* Button clearly reads **"Pre-Launch Preview — Join Launch Updates"** (linking to `/contact` or inline 180 Traffic Director Waitlist form with zero fake checkout!).
     - *If `canActivateLiveCheckout()` is `true`:* Clicks **"Continue to Checkout"** -> Server creates 180 Pay session -> Launches `180 Pay` bottom sheet -> Redirects to `/checkout/success?session_id=...` -> Server verifies payment -> Displays Google Drive library link & setup instructions.
4. **Contact & Inquiry Flow (`/contact`):**
   - Fills Full Name, Email, Inquiry Reason, Message (plus optional Phone / Lead consent per `s5nzh2c2zy` alignment) -> Inline blur/submit validation -> Submits to `/api/leads` (`180 Traffic Director`) AND (when `NEXT_PUBLIC_SUPPORT_EMAIL` is set) automatically opens Gmail Web Compose in a new tab -> Shows honest confirmation card explaining user must click **Send** inside Gmail, plus immediate `Open in Gmail`, `mailto:`, and `Copy Message Summary` buttons.

---

## 3. Section-by-Section Wireframe Blueprints

### 3.1 Home Page (`/`) — 11 Editorial Sections
1. **Optional Pre-Launch Notice Banner (Only if needed; single-line, non-sticky, Warm Gold Tint `#FAF3E6`):**
   - Plain disclosure: *"Pre-launch editorial preview: full digital download checkout opens once title-by-title licensing verification is complete."* (Zero fake countdowns.)
2. **Editorial Hero (`#F7F5F0` Warm Ivory):**
   - Left (`7 cols` on desktop): Eyebrow (`CURATED PERSONAL-GROWTH LIBRARY` in `#7A5923`), Single `<h1>` (`--text-display` Newsreader: *"A better life begins with a better read."*), Lead copy explaining the dual-collection curation (`15 iconic reads · 14 overlooked discoveries · Original reading guides`), Primary CTA (`Explore the Library` -> `/library`), Secondary CTA (`See What's Included` -> `/bundle`).
   - Right (`5 cols` on desktop): Custom SVG/HTML **Multi-Device Library Preview Visual** showing a tablet + phone displaying the 6 themes & 1-page reading guide layout (`fetchpriority="high"`, crisp aspect ratio `4:3`, zero CLS).
3. **Verifiable Fact & Trust Strip (`#EFECE4` Secondary Paper):**
   - 4 factual pillars (no invented buyer counts): `Curated 2-Collection Path`, `PDF + EPUB Multi-Device Ready`, `6 Structured Growth Themes`, `Transparent Licensing Ledger`.
4. **Collection 01: The Iconic 15 Showcase (`#FFFFFF` / `#F7F5F0`):**
   - Section eyebrow (`COLLECTION 01`) + `<h2>` + positioning quote (*"The books that shaped modern personal development. Master the fundamentals."*).
   - Horizontal 4-card specimen preview strip (typographic archival cards with Forest Green spine accents + transparent `Rights Review` note) + link to `/library?collection=iconic-15`.
5. **Collection 02: The Hidden Shelf Showcase (`#1B4332` Forest Green Dark Band, `#F7F5F0` Warm Ivory text, `#D9B97D` Soft Gold eyebrow):**
   - `<h2>` *The Hidden Shelf* + *"Some books entertain you. Others change the questions you ask."* (Strictly framed as overlooked classics & deeper philosophy—zero "banned book" claims.)
   - 4 high-contrast charcoal/gold typographic specimen cards (showcasing cleared classics *Meditations*, *Enchiridion*, *As a Man Thinketh*, *The Crowd*) + CTA to `/library?collection=hidden-shelf`.
6. **Six Thematic Pillars Explorer (`#F7F5F0` Warm Ivory):**
   - Custom **6-Pillar Curriculum Visual** + 6 clickable cards (`Mindset & Personal Growth`, `Productivity & Discipline`, `Money & Financial Literacy`, `Relationships & Communication`, `Career & Success`, `Mindfulness & Wellbeing`) linking directly to `/library?category=<slug>`.
7. **What's Included & Original Value-Adds (`#EFECE4` Secondary Paper):**
   - Split comparison: Curated Ebooks (pending final cleared scope) + Planned Original Companion System (`29 One-Page Original Guides`, `Reading Tracker`, `30-Day Planner`, `Habit Tracker`, `Goal-Setting Workbook`), clearly distinguishing confirmed vs proposed inclusions.
8. **How Digital Delivery & Reading Works (`#FFFFFF` Elevated Surface Band):**
   - 3 clean numbered steps (`01. Choose Your Path`, `02. Download Clean PDF + EPUB`, `03. Read on Kindle, Apple Books, Kobo, Phone, or Laptop`) + device compatibility row.
9. **Original Editorial Guide Sample Preview (`#F7F5F0` Warm Ivory):**
   - Shows a **100% original sample** of our 5-part 1-page editorial guide format applied to a cleared classic (*As a Man Thinketh* or *How to Live on 24 Hours a Day* — zero copyrighted excerpts!).
10. **Why Curated Library vs. $1–$4 Mega-Bundles (`#EFECE4`):**
    - Clean 2-column semantic `<table>` comparison contrasting *Typical 1,000+ PDF Dumps* vs *The Better You Library* (Curation, Format QA, Original Guides, Legal Transparency).
11. **Practical FAQ + Final Editorial CTA (`#F7F5F0` -> `#1B4332` Final Card):**
    - Top 6 buyer questions in accessible `<details>` accordions + link to `/faq`, closing with calm CTA to `/bundle` and `/contact`.

### 3.2 Library Explorer (`/library`)
- Page Header (`<h1>` + scope & rights-transparency explanation banner).
- Sticky/Inline `<search>` + Filter Bar:
  - **Collection Tabs** (`All`, `The Iconic 15`, `The Hidden Shelf`, `Public-Domain Shortlist`) implementing WAI-ARIA `tablist` / `focusgroup` keyboard patterns (`ArrowLeft`/`ArrowRight`, `aria-selected`, 3px bottom bar indicator—never color alone!).
  - **6-Theme Filter Chips** (horizontal scroll strip on mobile with fade hint, wrap on tablet/desktop).
  - **Rights Filter Select** (`All Statuses`, `Cleared Classics`, `Under Rights Review`).
- Responsive Specimen Card Grid (`1 col` mobile, `2 cols` tablet, `3 cols` laptop/desktop using CSS `subgrid` row alignment) with empty-results reset state.

### 3.3 Bundle / Offer Detail (`/bundle`)
- Single-column focused conversion layout (`7 cols` breakdown + `5 cols` sticky offer summary card on desktop; bottom summary card on mobile).
- Exact pricing tier tabs/selector (`$9.99 Launch Hypothesis` / `$14.99 Standard` / `$19.99 Premium` flagged clearly as *Proposed Pre-Launch Tiers* until confirmed).
- Compatibility & File Specs table (`EPUB`, `PDF`, Kindle, Apple Books, Kobo, iOS, Android, macOS, Windows).
- Honest Checkout Boundary card (180 Pay integration boundary / Waitlist CTA until live approval).

### 3.4 About (`/about`) & FAQ (`/faq`) & Legal Drafts (`/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/copyright`)
- Narrow `65ch–68ch` reading column for effortless typography, clear section TOC on legal drafts, and prominent yellow/gold warning callout marking all `[MISSING_OWNER_INPUT]` business fields (legal entity, address, support email, final refund days).

### 3.5 Contact Page (`/contact`)
- Split editorial grid (`5 cols` direct help notes & what happens after submit; `7 cols` accessible `ContactForm`).
- Explicit pre-submit notice: *"Submitting opens a prefilled draft in Gmail—you must click Send inside Gmail to deliver your email. Submitting also logs your inquiry with our support team if selected."*

---

## 4. Adaptive Multi-Device UX Matrix

| Dimension | Small & Standard Mobile (`320px – 430px`) | Tablet (`768px – 1024px`) | Laptop (`1280px – 1440px`) | Wide Desktop PC (`1600px – 2560px+`) |
|---|---|---|---|---|
| **Container & Gutters** | `100%` fluid width, `16px–20px` side padding, zero horizontal overflow | `max-width: 100%`, `24px–32px` side gutters | `max-width: 1320px` centered, `40px–48px` gutters | **Strictly capped at `1320px` centered** (`--container-max`) so lines never stretch edge-to-edge |
| **Header & Nav** | Logo + Menu `<dialog>` drawer button (`44×44px` tap target) | Menu drawer on `768px`; full horizontal nav at `1024px` (`lg`) | Full single-row nav + Forest Green CTA | Same clean single-row nav; generous balance |
| **Hero Layout** | Stacked: Headline + CTA above fold -> Device preview below | 2-column compact split (`6/6`) at `768px+` | 12-col split (`7/5`) with large device composition | Centered `1320px` grid with airy vertical margin |
| **Book Grid (`/library`)** | 1-col stack; horizontal-scroll category chips (`scroll-snap-type: x proximity`) | 2-col `subgrid` cards; wrapped category pills | 3-col `subgrid` cards; single-row filter bar | 3-col `subgrid` cards (keeps card reading width optimal, never tiny 6-col strips) |
| **Forms (`/contact`)** | Full-width stacked inputs, `font-size >= 16px` (prevents iOS auto-zoom), `min-height: 52px` coarse target, `inputMode`/`autocomplete`/`enterKeyHint` | 2-col Name+Email row -> full-width Subject & Message | Split 5/7 info + form layout | Same centered split layout (`<= 68ch` inputs) |
| **Hover vs Touch** | `@media (hover: none)`: no hover traps; visible action affordances | Touch-safe targets (`>= 44×44px`) | `@media (hover: hover)`: subtle card lift & border contrast | Crisp pointer feedback + keyboard `:focus-visible` |

---

## 5. Component & Form State Specifications

1. **Interactive Controls (`Button`, `Tab`, `Link`, `Accordion`):**
   - **Default:** High-contrast foreground/background per `DESIGN.md` §2.2.
   - **Hover (`@media (hover: hover)`):** Forest Green darkens (`#1B4332 -> #133124`); secondary buttons gain tinted background (`#EFECE4`).
   - **Focus-Visible:** `outline: 3px solid #1B4332; outline-offset: 3px` (never clipped; `scroll-padding-top` clears sticky header).
   - **Active:** Subtle `scale(0.98)` (skipped under `prefers-reduced-motion`).
   - **Disabled / Boundary:** `aria-disabled="true"` where users still need explanation tooltip/text rather than silent non-focusable lockouts.
2. **Library Filter States:**
   - **Loading:** Space-reserved skeleton matching card grid height (zero CLS).
   - **Empty Filter / Search:** Clear editorial card (*"No titles match 'xyz' in this filter."*) + 1-click **"Reset All Filters"** button.
3. **Contact Form States (`ContactForm`):**
   - **Pristine:** `aria-invalid="false"` on all fields; hints placed **above** inputs (`aria-describedby`) so mobile autocomplete menus never obscure them.
   - **Invalid on Blur / Failed Submit:** CSS `:user-invalid` border (`#991B1B`) + inline icon (`❌`) + actionable fix message linked dynamically via `aria-describedby`, plus single polite `aria-live` announcer (`500ms` delay) and focus moved to first invalid input on failed submit. Submit button stays enabled until valid submit.
   - **Submitting (API sync):** Button text `"Sending…"` (`…` ellipsis), `aria-busy="true"`.
   - **Success (Gmail Opened):** Honest banner (*"Your prefilled draft opened in Gmail. Review your note and click Send inside Gmail to deliver it."*) + **Persistent Fallback Box** (`Open Gmail Compose` link, `Open Default Email App (mailto:)` link, `Copy Message Summary` button with `"Copied!"` live feedback) — automatically highlighted if `window.open` returns `null` / popup blocked!
   - **Missing Support Email Guard:** If `NEXT_PUBLIC_SUPPORT_EMAIL` is unset, shows clear developer/owner configuration banner and logs only to 180 Traffic Director if explicitly enabled, never guessing an email address.
