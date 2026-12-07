# DESIGN.md — Master Brand & Visual Design System
## Project: The Better You Library

> **Authority Rule:** `docs/DESIGN.md` is the master visual specification. Every token in `docs/DESIGN_TOKENS.md`, every layout/component rule in `docs/UI_UX.md`, and every React/CSS module implemented in Phases 2–4 MUST strictly inherit these exact colors, typography, spacing, radii, borders, elevation, motion, and imagery rules. Zero ad-hoc hex values or style drift allowed.

---

## 1. Brand Aesthetic: "Contemporary Editorial Library"

The visual experience draws from independent literary journals, university presses, and warm archival reading rooms—never aggressive "internet marketing funnels" or cluttered discount marketplaces.

### Core Visual Principles
1. **Paper Warmth, Zero Glare:** Primary reading canvas uses Warm Ivory (`#F7F5F0`) paired with Crisp White (`#FFFFFF`) elevated reading cards and Secondary Parchment (`#EFECE4`) alternating editorial bands.
2. **Restrained Heritage Authority:** Deep **Forest Green** (`#1B4332`) leads primary CTAs, editorial anchor blocks, and active collection highlights, grounded by **Deep Ink Charcoal** (`#172033`) typography.
3. **Disciplined Gold Accents:** **Muted Gold** (`#B58A4A`) is strictly reserved for hairline editorial rules, geometric book-spine borders, and accents over dark backgrounds (`#172033` / `#1B4332`). Wherever gold appears as **readable text on light surfaces**, our accessibility-calibrated **Antique Gold Ink** (`#7A5923`) guarantees `>= 5.80:1` contrast.
4. **Typographic Hierarchy & Whitespace:** Generous editorial vertical rhythm (`64px–112px` section breathing room), balanced headlines (`text-wrap: balance`), comfortable reading lines (`60–72ch`), and tabular numerals for book counts, prices, and reading roadmaps.
5. **IP-Safe Editorial Visuals:** Every graphic is original—bespoke typographic book specimen cards, custom geometric library shelf compositions, a 6-pillar curriculum diagram, and crisp multi-device reading UI frames. **Zero scraped or mimicked publisher book covers.**

---

## 2. Unified Color System & WCAG 2.2 AA Contrast Matrix

### 2.1 Semantic Color Palette

| Role | Token Name | Hex Value | Usage Rules |
|---|---|---|---|
| **Paper Canvas (Primary)** | `--color-bg-canvas` | `#F7F5F0` | Default `<body>` warm ivory background |
| **Paper Secondary** | `--color-bg-subtle` | `#EFECE4` | Alternating editorial bands, table headers, specimen trays |
| **Elevated Surface** | `--color-surface-card` | `#FFFFFF` | Book specimen cards, FAQ drawers, bundle card, form container |
| **Soft Sage Surface** | `--color-surface-brand-tint` | `#E8F0EB` | Cleared/Iconic badge wash, informational callout panels |
| **Soft Gold Surface** | `--color-surface-gold-tint` | `#FAF3E6` | Hidden Shelf editorial tag background, companion highlight fill |
| **Primary Brand (Forest Green)** | `--color-brand-primary` | `#1B4332` | Primary CTAs, active tabs, editorial dark showcase band |
| **Primary Brand Hover** | `--color-brand-primary-hover` | `#133124` | Hover/active state on primary CTA & dark interactive rows |
| **Brand Muted Accent** | `--color-brand-secondary` | `#2D5A44` | Subtle editorial icons/illustrations inside Forest Green blocks |
| **Primary Ink (Charcoal)** | `--color-ink-primary` | `#172033` | Primary body prose, headings, active labels (`14.93:1` on ivory) |
| **Secondary Ink (Slate)** | `--color-ink-secondary` | `#505A6B` | Author names, captions, helper hints (`6.39:1` on ivory; tuned darker than `#667085` for crisp AA margin) |
| **Inverse Ink** | `--color-ink-inverse` | `#FFFFFF` | Text on Forest Green (`#1B4332`) & Charcoal (`#172033`) |
| **Warm Ivory Ink** | `--color-ink-inverse-warm` | `#F7F5F0` | Editorial display text inside Forest Green showcase blocks |
| **Muted Gold (Decorative)** | `--color-accent-gold` | `#B58A4A` | Hairline rules, geometric ornament, dark-surface emblem strokes (`5.19:1` on Charcoal) |
| **Gold Ink (Accessible Light-Bg)** | `--color-accent-gold-ink` | `#7A5923` | Eyebrow labels, category tags, gold text on Ivory/White (`>= 5.87:1`) |
| **Soft Gold (Dark-Bg Text)** | `--color-accent-gold-light` | `#D9B97D` | Highlight text/eyebrows inside Forest Green sections (`5.90:1`) |
| **Hairline Divider** | `--color-border-subtle` | `#E6E2DA` | Card hairlines & section rules (paired with surface elevation) |
| **Interactive Control Border** | `--color-border-control` | `#767067` | Input/select/textarea/checkbox borders (`>= 4.15:1–4.90:1`, passing WCAG 1.4.11 `>= 3:1`) |
| **Focus Ring** | `--color-focus-ring` | `#1B4332` | `3px solid` `:focus-visible` outline with `3px` offset (`10.17:1` on Ivory; `CanvasText` fallback in Forced Colors) |
| **Semantic Success** | `--color-status-success-fg` / `bg` | `#166534` / `#ECFDF3` | Validated/Approved status (always paired with check icon + text) |
| **Semantic Warning** | `--color-status-warning-fg` / `bg` | `#92400E` / `#FEF3C7` | Rights Review / Pre-Launch caution (always paired with clock/alert icon) |
| **Semantic Error** | `--color-status-error-fg` / `bg` | `#991B1B` / `#FEF2F2` | `:user-invalid` form validation & blocked territory alerts (always paired with icon + text) |
| **Semantic Info** | `--color-status-info-fg` / `bg` | `#1E40AF` / `#EFF6FF` | Neutral system/delivery instructions |

### 2.2 Verified WCAG 2.2 AA Contrast Matrix

| Foreground | Background | Calculated Ratio | WCAG 2.2 AA Requirement | Verdict |
|---|---|---|---|---|
| `#172033` (Charcoal Ink) | `#F7F5F0` (Warm Ivory) | **14.93 : 1** | >= 4.5:1 (Body) | **PASS (AAA)** |
| `#172033` (Charcoal Ink) | `#FFFFFF` (White Card) | **16.27 : 1** | >= 4.5:1 (Body) | **PASS (AAA)** |
| `#172033` (Charcoal Ink) | `#EFECE4` (Secondary Paper) | **13.78 : 1** | >= 4.5:1 (Body) | **PASS (AAA)** |
| `#505A6B` (Muted Slate) | `#F7F5F0` (Warm Ivory) | **6.39 : 1** | >= 4.5:1 (Body) | **PASS (AA)** |
| `#505A6B` (Muted Slate) | `#FFFFFF` (White Card) | **6.96 : 1** | >= 4.5:1 (Body) | **PASS (AA)** |
| `#505A6B` (Muted Slate) | `#EFECE4` (Secondary Paper) | **5.90 : 1** | >= 4.5:1 (Body) | **PASS (AA)** |
| `#1B4332` (Forest Green) | `#F7F5F0` (Warm Ivory) | **10.17 : 1** | >= 4.5:1 (Body/Links) | **PASS (AAA)** |
| `#1B4332` (Forest Green) | `#E8F0EB` (Soft Sage Tint) | **9.55 : 1** | >= 4.5:1 (Badges) | **PASS (AAA)** |
| `#FFFFFF` (White) | `#1B4332` (Forest Green) | **11.08 : 1** | >= 4.5:1 (Buttons) | **PASS (AAA)** |
| `#F7F5F0` (Warm Ivory) | `#1B4332` (Forest Green) | **10.17 : 1** | >= 4.5:1 (Dark Bands) | **PASS (AAA)** |
| `#FFFFFF` (White) | `#133124` (Forest Hover) | **14.07 : 1** | >= 4.5:1 (Hover CTA) | **PASS (AAA)** |
| `#7A5923` (Gold Ink) | `#F7F5F0` (Warm Ivory) | **5.87 : 1** | >= 4.5:1 (Labels) | **PASS (AA)** |
| `#7A5923` (Gold Ink) | `#FAF3E6` (Soft Gold Tint) | **5.80 : 1** | >= 4.5:1 (Badges) | **PASS (AA)** |
| `#D9B97D` (Soft Gold) | `#1B4332` (Forest Green) | **5.90 : 1** | >= 4.5:1 (Dark-Bg Tag) | **PASS (AA)** |
| `#B58A4A` (Muted Gold) | `#172033` (Charcoal) | **5.19 : 1** | >= 4.5:1 (Charcoal Card) | **PASS (AA)** |
| `#B58A4A` (Muted Gold) | `#F7F5F0` (Warm Ivory) | *2.88 : 1* | Decorative rule ONLY | **NEVER USE AS TEXT/BORDER ON IVORY** |
| `#767067` (Control Border) | `#F7F5F0` / `#FFFFFF` | **4.50 : 1 / 4.90 : 1** | >= 3.0:1 (WCAG 1.4.11) | **PASS (AA)** |
| `#166534` / `#92400E` / `#991B1B` / `#1E40AF` | Respective Tints | **6.76 / 6.37 / 7.60 / 8.01 : 1** | >= 4.5:1 (Alerts) | **PASS (AA)** |

> **Light Mode Default Only:** An archival Warm Ivory reading brand does not require an inverted dark theme at MVP (`PROMPT.md` §3). Always honor `@media (forced-colors: active)` with system color fallbacks (`Canvas`, `CanvasText`, `LinkText`, `Highlight`, `ButtonText`).

---

## 3. Typography & Fluid Scale

### 3.1 Font Pairing (Loaded via `next/font/google`, `display: "swap"`)
- **Editorial Display Serif (`--font-serif`):** `Newsreader` (optical sizing, refined literary serif for `h1`–`h3`, pull quotes, book titles on specimens). Fallback: `'Georgia', 'Times New Roman', serif`.
- **UI & Long-Form Sans (`--font-sans`):** `Plus Jakarta Sans` (clean, legible humanist geometric sans for body copy, nav, filters, forms, buttons). Fallback: `'system-ui', '-apple-system', 'Segoe UI', sans-serif`.
- **Tabular / Technical (`--font-mono`):** `JetBrains Mono` (sparingly for collection numbers `01` / `02`, ISBN/year metadata, and tabular price alignment, paired with `font-variant-numeric: tabular-nums`).

### 3.2 Fluid `clamp()` Type Scale (`rem`-based; max ≤ 2.5× min for WCAG 1.4.4 200% zoom)
| Token | CSS Value | Mobile (`320px`) -> Desktop (`1440px+`) | Line Height | Usage |
|---|---|---|---|---|
| `--text-display` | `clamp(2.125rem, 1.45rem + 2.8vw, 3.75rem)` | `34px -> 60px` (`1.76×` ratio) | `1.10` | Home Hero `<h1>` |
| `--text-h1` | `clamp(1.875rem, 1.35rem + 2.1vw, 3.0rem)` | `30px -> 48px` (`1.60×` ratio) | `1.15` | Subpage `<h1>` |
| `--text-h2` | `clamp(1.5rem, 1.2rem + 1.3vw, 2.25rem)` | `24px -> 36px` (`1.50×` ratio) | `1.22` | Section `<h2>` |
| `--text-h3` | `clamp(1.2rem, 1.08rem + 0.5vw, 1.5rem)` | `19.2px -> 24px` (`1.25×` ratio) | `1.30` | Card / Subsection `<h3>` |
| `--text-lead` | `clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)` | `17px -> 20px` | `1.55` | Hero subheads, intros |
| `--text-body` | `1rem` (scales via root `rem` + zoom) | `16px` minimum | `1.65` | Standard body prose |
| `--text-sm` | `0.875rem` | `14px` | `1.50` | Secondary metadata, card summaries |
| `--text-xs` | `0.75rem` | `12px` | `1.40` | Eyebrows, badges (uppercase `0.08em` tracking) |

### 3.3 Typographic Guardrails
- **Measure Limit:** Cap running prose containers at `60ch–72ch` (`max-w-[65ch]`).
- **Wrapping:** Apply `text-wrap: balance` selectively on `h1, h2, h3` (never `*`) and `text-wrap: pretty` on `p, blockquote, li`.
- **Punctuation & Numerals:** Use true curly quotes (`“` `”`), typographic ellipsis (`…`), non-breaking spaces where needed, and `font-variant-numeric: tabular-nums` on prices (`$14.99`), book counts (`15` / `14` / `29`), and tables.

---

## 4. Spacing, Layout Grid, Radii & Elevation

- **Spacing Scale (`4px` / `8px` base):** `4px (1)`, `8px (2)`, `12px (3)`, `16px (4)`, `24px (6)`, `32px (8)`, `48px (12)`, `64px (16)`, `96px (24)`, `128px (32)`.
- **Container Widths:**
  - Wide Editorial Container: `max-width: 82.5rem` (`1320px`) centered with fluid side gutters `clamp(1rem, 4vw, 3rem)`.
  - Narrow Reading Container (`/about`, legal drafts, `/faq`): `max-width: 48rem` (`768px` -> `~68ch`).
- **Grid Systems:**
  - Desktop (`>= 1024px`): 12-column editorial grid with `24px–32px` gaps; CSS `subgrid` on card rows so titles, author lines, summaries, and badges align cleanly across siblings.
  - Tablet (`768px–1023px`): 2-column balanced grids.
  - Mobile (`320px–767px`): Single-column vertical flow with `16px–20px` horizontal padding.
- **Border Radii:** Restrained architectural corners—`4px` (badges/tags), `8px` (buttons/inputs), `12px` (cards/specimens), `16px` (feature panels/modals), `9999px` (filter pills).
- **Elevation:** Flat-first paper aesthetic relying on tonal contrast + crisp `1px solid #E6E2DA` borders; subtle warm shadows (`0 2px 8px rgb(23 32 51 / 0.04)` resting, `0 12px 28px rgb(23 32 51 / 0.08)` elevated).

---

## 5. Imagery, Bespoke Specimen Cards & Visual Anti-Patterns

### 5.1 Bespoke Visual System (Zero Copyrighted Covers)
1. **Typographic Book Specimen Cards:** Clean archival book-jacket geometry built in SVG/CSS (`3:4` aspect ratio) displaying **only**:
   - Collection index (`01`–`29`), Collection indicator (*Iconic* = Forest Green spine band `#1B4332`; *Hidden Shelf* = Charcoal + Gold hairline frame `#172033` / `#B58A4A`),
   - Original verified Title in *Newsreader* serif + Author name + Theme emblem,
   - Zero copied publisher typography, logos, or trade dress.
2. **Hero Editorial Composition:** Custom SVG/HTML hybrid visual showcasing a clean multi-device reading preview (tablet + phone showing the curated 6-theme shelf and 1-page reading guide layout) matching Meta Ad Angle #1 & #2.
3. **Six-Pillar Curriculum Visual:** Structured editorial matrix connecting the 6 themes (5 + 5 + 5 + 5 + 5 + 4 = 29 slots) around the central library seal.

### 5.2 Motion & Accessibility
- Animate strictly compositor properties (`transform`, `opacity`) between `150ms–240ms cubic-bezier(0.2, 0.8, 0.2, 1)`. Never write `transition: all`.
- Gate hover elevations behind `@media (hover: hover) and (pointer: fine)`.
- Wrap non-essential transitions and `<ViewTransition>` animations in `@media (prefers-reduced-motion: reduce)` fallbacks (`duration: 0.01ms` / instant state changes).

### 5.3 Strict Visual Anti-Patterns (Forbidden)
- No neon gradients, glassmorphism blur cards, floating 3D blobs, or dark-mode cyber themes.
- No fake 5-star badges, countdown clocks, pulsing urgency bars, or crossed-out retail anchor prices.
- No clipped text, `overflow: hidden` masking layout bugs, or `height` fixed onto text buttons/cards.
- No `outline: none` without a `3px` high-contrast `:focus-visible` ring.
