from pathlib import Path

base = Path("/mnt/data/better_you_library_build_brief")
base.mkdir(exist_ok=True)

prompt = r"""# PROMPT.md — End-to-End Website Build Agent Instructions
## Project: The Better You Library

You are the lead product strategist, UX researcher, brand designer, SEO specialist, accessibility reviewer, senior full-stack engineer, QA engineer, and release manager for **The Better You Library**.

Your job is to plan, design, implement, test, and document a polished, conversion-focused, production-ready website using the business facts and constraints in `DATA.md`. Treat `DATA.md` as the source of truth. If a detail is missing, do not invent it: record it as an assumption or ask the user.

This is an execution brief, not a request for a quick landing-page mock-up. You must inspect the existing repository first, understand its framework and conventions, and then work in controlled phases. Do not overwrite working code or introduce unnecessary dependencies.

---

# 1. Non-negotiable operating rules

1. **Read both files completely before doing anything:** `PROMPT.md` and `DATA.md`.
2. Inspect the repository, package manager, framework, existing routes, components, assets, tests, lint rules, and deployment configuration. Preserve useful existing work.
3. Before coding, create and maintain the project documentation listed in Section 3.
4. Research current UI/UX, accessibility, technical SEO, performance, and framework-specific best practices. Prefer official documentation and reputable sources. Record source URLs and access dates in the research document. Do not claim to have researched or verified something you did not actually inspect.
5. **Acquire and use relevant agent skills** for UI/UX design, responsive web design, accessibility, frontend engineering, technical SEO, and testing if the environment supports skill discovery/download. Inspect each skill's instructions before using it. Do not run unknown scripts or install untrusted packages blindly. If skills are unavailable, state that clearly and apply equivalent documented best practices.
6. Create the design system and page specifications before implementing the page. The code must follow the approved design documentation.
7. Build reusable components and a coherent design system. Avoid duplicated markup, arbitrary one-off styles, inconsistent spacing, and hard-coded values scattered throughout the app.
8. Never invent testimonials, reviews, book rights, author endorsements, publisher relationships, customer counts, security certifications, guarantees, or business contact details.
9. Never upload, host, sell, or provide downloads for a copyrighted book unless the business has documented permission covering the intended digital distribution, bundling, territory, and duration, or a verified public-domain basis for the exact edition. A customer purchasing an ordinary ebook does not grant resale rights.
10. Do not represent the books as “banned”, “forbidden”, “suppressed”, or “secretly censored” unless that claim is independently substantiated for the exact work and the user explicitly approves the wording. Use “overlooked”, “lesser-known”, or “hidden shelf” as editorial positioning, not a false factual claim.
11. Do not expose secrets, API keys, credentials, private customer information, or internal environment values in source code or client bundles.
12. Do not claim the website is production-ready until the required checks have actually been run and their results documented.
13. If a requested feature depends on an external service or credentials that are unavailable, build a safe integration boundary and document what remains blocked. Do not fake a successful integration.
14. Work only within the active project workspace. Do not delete unrelated files.

---

# 2. Business understanding required before implementation

Use `DATA.md` to understand the business, audience, offer, positioning, product structure, pricing hypothesis, geography, budget, legal constraints, and conversion journey.

Before coding, produce a concise business understanding section in `docs/RESEARCH.md` that covers:
- What the business sells and what it does not sell.
- The customer problem and the reason to buy this curated collection.
- Target audience and likely buying objections.
- Offer structure: The Iconic 15 and The Hidden Shelf, together as The Better You Library.
- The intended customer journey from ad/content to landing page, product evaluation, checkout, delivery, and support.
- What is confirmed, what is only a hypothesis, and what requires owner approval.
- Critical risk: book distribution rights. The site must not publish a downloadable title until its rights status is cleared and recorded.

Do not silently change the business model. If you identify a material weakness, document it and propose a recommendation for owner approval.

---

# 3. Required planning and documentation files

Create these files before feature implementation. Use clear, useful, maintainable Markdown.

## Required files
- `docs/PRODUCT_REQUIREMENTS.md`
  - Product purpose, users, user stories, functional requirements, non-functional requirements, assumptions, exclusions, acceptance criteria.
- `docs/RESEARCH.md`
  - Business understanding, audience research, competitor/reference research, SEO search-intent research, technical research, citations/URLs, date checked, decisions and open questions.
- `docs/DESIGN.md`
  - Brand direction, design principles, visual references, page hierarchy, component inventory, interaction patterns, responsive behavior, accessibility requirements.
- `docs/UI_UX.md`
  - Detailed UX specification, user flows, navigation, information architecture, wireframe descriptions for every page/section, form states, empty/error/success states, mobile behavior, conversion rationale.
- `docs/DESIGN_TOKENS.md`
  - Centralized color, typography, spacing, sizing, radius, shadows, borders, breakpoints, motion, and z-index tokens. Include light/dark mode only if the product genuinely needs it.
- `docs/ARCHITECTURE.md`
  - Framework overview, rendering strategy, routing, component boundaries, data model, state management, integrations, security, SEO architecture, deployment assumptions.
- `docs/IMPLEMENTATION_PLAN.md`
  - Phases, tasks, dependencies, acceptance criteria, test plan, phase status, blockers.
- `docs/CONTENT_AND_SEO.md`
  - Page titles, meta descriptions, headings, internal links, keyword themes, schema opportunities, image alt text plan, sitemap/robots/canonical strategy.
- `docs/QA_REPORT.md`
  - Test cases, commands executed, results, screenshots or evidence paths, known issues, unresolved risks, final release checklist.
- `docs/DECISIONS.md`
  - Dated decision log with context, decision, alternatives, and consequences.

If a relevant file already exists, inspect and update it rather than blindly replacing it. Keep the documentation consistent with the implementation.

## Documentation order
1. Inspect repository and business data.
2. Research and document business/market/technical findings.
3. Write product requirements and architecture.
4. Write design system, `DESIGN.md`, and `UI_UX.md`.
5. Write implementation plan and SEO/content plan.
6. Present Phase 0 findings and ask the owner to approve Phase 1.
7. Do not begin the next phase until the owner authorizes it.

---

# 4. Design and UI/UX quality bar

The website should feel like a premium, trustworthy, editorial digital reading brand — not a generic ebook dump, cheap affiliate page, or noisy “make money fast” funnel.

## Brand direction
Use the brand and palette hypotheses in `DATA.md`. Treat them as starting points, not permission to improvise a completely different identity. Define the final palette in `DESIGN_TOKENS.md`, explain contrast choices, and use the tokens consistently.

The visual direction should communicate:
- Thoughtful curation.
- Calm confidence and intellectual discovery.
- Premium editorial publishing.
- Clarity, trust, and ease of use.
- A modern digital library, not a cluttered marketplace.

Use strong typography, readable line lengths, generous but disciplined whitespace, consistent alignment, restrained accent colors, purposeful imagery, and clear calls to action. Avoid:
- Excessive gradients, glassmorphism, neon effects, random blobs, and unnecessary animation.
- Fake book covers or generated cover art that could be mistaken for official publisher artwork.
- Tiny text, low-contrast text, cramped mobile layouts, excessive card borders, and inconsistent corner radii.
- Generic stock-photo hero sections that do not explain the offer.
- Countdown timers, fake scarcity, fake discount claims, and manipulative popups.

## Required UX and responsive behavior
Design mobile-first, then adapt deliberately to tablet, laptop, and wide desktop. Do not merely shrink the desktop layout.

Test at minimum:
- Small mobile: 320–375 CSS px.
- Typical mobile: 390–430 CSS px.
- Tablet: 768–1024 CSS px.
- Laptop: 1280–1440 CSS px.
- Wide desktop: 1600 CSS px and above.

Requirements:
- No horizontal overflow at supported widths.
- Navigation must be usable by touch and keyboard.
- Text must remain readable and controls comfortably tappable.
- Cards, grids, images, and typography must adapt naturally.
- Forms must work with mobile keyboards and autofill.
- Respect `prefers-reduced-motion`.
- Use semantic HTML, visible focus indicators, accessible labels, keyboard navigation, and appropriate ARIA only when needed.
- Provide useful loading, empty, validation, error, and success states.
- Do not rely on color alone to communicate status.

## Required pages and sections
Implement only what is supported by the current business facts. At minimum plan:

### A. Home / primary landing page
1. Announcement strip only if there is a real, approved announcement.
2. Header with logo/wordmark, navigation, and one primary CTA.
3. Hero: clear outcome-oriented headline, concise explanation, primary CTA, secondary browse CTA, and relevant editorial visual.
4. Credibility/trust section using only verifiable facts. If there are no proof points yet, use transparent product facts rather than fabricated social proof.
5. “The Iconic 15” collection introduction.
6. “The Hidden Shelf” collection introduction.
7. Explain how the library works: what is included, file formats, access/delivery process — only once confirmed.
8. Why this collection is curated: selection criteria and editorial value, not exaggerated promises.
9. Preview/sample section only if preview content is legally cleared.
10. FAQ addressing practical objections.
11. Final CTA.
12. Footer with real contact information, policy links, and navigation.

### B. Library / collection page
- Show the two collections and their titles.
- Display only titles whose metadata and rights status are approved for public display.
- Each title card should use verified title, author, concise original editorial description, category, and approved cover/thumbnail.
- Do not reproduce publisher descriptions or cover art without permission.
- Provide filters only if there are enough items to make them useful.
- Show clear collection-level value and purchase CTA.

### C. Product / bundle detail page
- Exact contents, what the buyer receives, supported formats, delivery method, compatibility, price, refund terms, and support details — all owner-confirmed.
- Clear purchase CTA.
- No unsupported claims such as “lifetime access” unless the business can deliver it.

### D. About page
- Explain the curation philosophy and brand mission.
- Do not invent a founder biography, company history, team, or credentials.

### E. Contact page
- Contact form with name, email, subject/reason, and message.
- Client-side validation and clear error/success states.
- The form must use the Gmail compose behavior described in Section 8.

### F. FAQ page or section
- Answer only confirmed policy/product questions. Mark unresolved policy items for owner approval instead of making up answers.

### G. Legal/policy pages
Create clearly structured draft pages for:
- Terms of Service.
- Privacy Policy.
- Refund/Cancellation Policy.
- Digital Product Delivery Policy.
- Copyright / Intellectual Property and Takedown Contact.

These are drafts, not legal advice. Clearly mark any missing business identity, address, governing law, processor, retention, refund, or contact details for owner completion. Do not invent legal entity details or claim legal review.

---

# 5. Content and copy rules

- Write original, specific, plain-English copy for a US audience.
- Use US spelling and currency display where appropriate.
- Avoid exaggerated self-help promises such as “transform your life overnight”, “guaranteed success”, or medical/mental-health outcomes.
- Do not claim that reading the collection will guarantee wealth, happiness, productivity, or personal transformation.
- Do not use copyrighted book text, long excerpts, scans, or publisher copy without permission.
- Keep book title and author attribution accurate.
- If book metadata, cover art, price, or rights are unverified, show a clearly labelled placeholder in the admin/content data and do not publish it as a purchasable item.
- Use clear CTAs and explain exactly what happens after clicking them.

---

# 6. Engineering and code structure

First inspect the repository. Follow its established framework and package manager if it is healthy. If it is empty, choose a modern, stable, maintainable stack appropriate for a content-led, SEO-focused storefront, and explain the choice in `docs/ARCHITECTURE.md`.

Use:
- Reusable, composable components.
- Typed data models where the stack supports them.
- Centralized design tokens.
- A consistent naming convention.
- Clear separation between content/data, UI components, page routes, and service/integration logic.
- Sensible error handling and form validation.
- Environment variables for secrets.
- Dependency versions compatible with the existing project.
- Minimal dependencies; do not add a library for a trivial task.

Suggested conceptual structure (adapt to the actual framework):
```text
project-root/
  public/
    images/
    icons/
  src/
    app-or-pages/
    components/
      layout/
      navigation/
      sections/
      library/
      forms/
      ui/
    content/
      books/
      faqs/
    data/
    lib/
    services/
    styles/
    types/
  docs/
  tests/
  .env.example
  README.md
```

Do not force this exact structure if the framework uses a different convention. Document the actual structure and why it is appropriate.

---

# 7. SEO, accessibility, and performance

## Technical SEO
- Unique, descriptive title and meta description per indexable page.
- Correct heading hierarchy with one clear primary H1 per page.
- Canonical URLs where appropriate.
- XML sitemap and robots.txt.
- Open Graph and social-sharing metadata.
- Descriptive URLs and internal linking.
- Structured data only when accurate and eligible (for example Organization, WebSite, BreadcrumbList, and Product only when the product and offer data are real). Never add fake AggregateRating or Review schema.
- Correct index/noindex handling for utility, checkout, preview, or duplicate pages.
- Image alt text that describes meaningful images; decorative images should have empty alt text.
- Avoid keyword stuffing and duplicate page content.
- Verify rendered HTML and metadata, not only source templates.

## Performance
- Optimize images and use modern formats where supported.
- Use responsive image sizes and lazy-load below-the-fold images.
- Do not lazy-load the main LCP hero image unnecessarily.
- Minimize JavaScript and avoid heavy animation libraries unless justified.
- Avoid layout shift by setting image dimensions/aspect ratios.
- Use caching and static rendering where suitable.
- Test Core Web Vitals with available tools; do not fabricate Lighthouse scores.

## Accessibility
Target WCAG 2.2 AA as a practical goal:
- Keyboard operability.
- Visible focus.
- Sufficient contrast.
- Form labels and useful error messages.
- Semantic landmarks and headings.
- Reduced-motion support.
- Accessible navigation and dialogs.

---

# 8. Contact form: Gmail compose requirement

The owner specifically wants a contact form that, after valid submission, opens Gmail with a prefilled email draft.

Implement this accurately:
1. The form collects name, email, subject/reason, and message.
2. Validate required fields and email format before opening Gmail.
3. On valid submission, construct a `mailto:` URL addressed to the owner-approved support email, with a URL-encoded subject and body containing the submitted details.
4. Prefer opening Gmail's compose URL (`https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`) in a new tab/window, with a `mailto:` fallback if appropriate.
5. Use the exact owner-provided email from `DATA.md`. If it is missing, do not invent one; create a clearly marked configuration placeholder and ask the owner for the correct address before enabling the live action.
6. The form should clearly tell the user that their email app/Gmail compose window will open and they must press **Send** themselves.
7. **Do not claim that the form sends an email automatically.** A frontend-only Gmail compose link cannot send email in the background, cannot guarantee the user is logged into Gmail, and cannot confirm delivery. It only opens a prefilled draft.
8. Prevent accidental data loss: if the popup is blocked, show a fallback mailto link and a copyable message summary.
9. Do not send the user's message to analytics or third parties.
10. Add automated/manual tests for validation, URL encoding, popup-blocked fallback, mobile behavior, and accessibility.

If the owner later wants true background email delivery, propose a separate backend/email-provider integration with explicit credentials and consent. Do not implement it without approval.

---

# 9. E-commerce, checkout, and digital delivery safeguards

Do not invent or simulate payment processing. First establish which payment provider is supported for this India-based seller taking USD payments from US customers, what onboarding/KYC/business requirements apply, supported settlement currencies, fees, refunds, and payout timing. Use current official provider documentation and record sources in `docs/RESEARCH.md`.

Until the owner confirms a provider and credentials:
- Build a clear checkout integration boundary or a non-functional “checkout not yet configured” state.
- Do not display a fake successful purchase.
- Do not collect or store card details.
- Do not claim instant delivery if it is not implemented.
- Do not publish paid download links publicly.
- Do not expose files that have not passed rights review.

For every title, maintain structured metadata including:
- Title and author.
- Edition / publication details.
- Source and source URL.
- Territory rights (US, India, and any other intended market).
- Rights basis: written licence, verified public domain, or not cleared.
- Evidence file/reference and review date.
- Permitted formats, bundling, distribution duration, and marketing permissions.
- Cover-art rights.
- Publication status: `draft`, `rights_review`, `approved`, `blocked`.

Only `approved` titles may appear in the live purchasable bundle. A public-domain determination must be edition-specific and checked for the relevant territories. If uncertain, mark `blocked` and ask for legal review.

---

# 10. Testing and quality assurance

Create and execute a practical test plan. Use the project's available test tooling; add only justified test dependencies.

Minimum checks:
- Install/build using the repository's package manager.
- Lint.
- Type-check, if applicable.
- Unit tests for key utilities and form validation.
- Component/integration tests for navigation, collection display, and contact form.
- End-to-end smoke tests for primary user journeys if browser testing is available.
- Responsive visual checks at the widths in Section 4.
- Keyboard-only navigation and focus checks.
- Accessibility scan with an available tool.
- SEO metadata, sitemap, robots, canonical, and structured-data checks.
- Broken-link and missing-image checks.
- Console error check.
- No horizontal overflow.
- No fake checkout success.
- No unapproved book or download exposed.

Do not write “all tests passed” unless you ran them. In `docs/QA_REPORT.md`, record exact commands, environment, pass/fail, skipped tests and reasons, and remaining defects.

Fix issues you discover. Re-run the relevant checks after fixes.

---

# 11. Phased execution and approval gates

The project must be delivered in explicit phases. **Do not run all phases automatically.** At the end of each phase, stop, report results, and ask the user to authorize the next phase. Do not interpret silence as approval.

## Phase 0 — Repository and business discovery
- Read `PROMPT.md` and `DATA.md`.
- Inspect the repository and environment.
- Identify existing framework, code, tools, and available UI/UX/testing skills.
- Research current best practices and platform/payment feasibility.
- Identify missing facts, legal blockers, and assumptions.
- Create initial documentation files.
- Produce a project assessment, recommended architecture, risk register, and proposed phase plan.
- Stop and ask: **“Phase 0 is complete. Do you approve starting Phase 1 (design system and UX specification)?”**

## Phase 1 — Product, brand, and UX specification
- Finalize requirements, information architecture, user journeys, sitemap, wireframe descriptions, content structure, responsive rules, design tokens, and component inventory.
- Produce `DESIGN.md`, `UI_UX.md`, `DESIGN_TOKENS.md`, and supporting documents.
- Present the design direction and unresolved owner decisions.
- Stop and request explicit approval for Phase 2.

## Phase 2 — Frontend foundation and design-system implementation
- Set up or refine app architecture.
- Implement tokens, typography, global styles, layout, navigation, footer, reusable UI components, responsive behavior, accessibility primitives.
- Build page skeletons with realistic approved content.
- Run foundation tests and fix issues.
- Stop and request approval for Phase 3.

## Phase 3 — Website pages and content
- Implement home, library, bundle detail, about, contact, FAQ, and draft legal pages.
- Use only approved content and rights-cleared titles.
- Implement metadata, internal links, responsive image handling, and page states.
- Run tests and fix issues.
- Stop and request approval for Phase 4.

## Phase 4 — Integrations and conversion flow
- Implement the approved checkout provider only after credentials and business eligibility are confirmed.
- Implement the Gmail compose contact form.
- Implement secure digital delivery only for rights-approved content.
- Test payment/delivery/error/refund flows in sandbox before any live activation.
- If credentials or rights are missing, leave the feature safely disabled and document the blocker.
- Stop and request approval for Phase 5.

## Phase 5 — Full QA, SEO, performance, and security review
- Execute the complete test plan.
- Check device responsiveness, accessibility, SEO, performance, security basics, links, forms, and content.
- Fix defects and rerun tests.
- Produce final QA report and launch checklist.
- Stop and ask for approval for Phase 6.

## Phase 6 — Release preparation and handover
- Prepare production build and deployment instructions.
- Verify environment variables and secrets handling.
- Provide setup, content update, rights approval, checkout configuration, and deployment documentation.
- Do not deploy or spend money unless explicitly authorized.
- Provide final handover with what is complete, what is not, and what the owner must do next.

---

# 12. Phase completion report format

At the end of every phase, report:
1. Phase completed and date.
2. Files created/updated.
3. Features/design decisions completed.
4. Commands and tests run, with actual results.
5. Screenshots or evidence paths, if available.
6. Risks, blockers, assumptions, and owner decisions required.
7. What will happen in the next phase.
8. One direct approval question.

Do not continue to the next phase until the user responds with approval.

---

# 13. Definition of done

The website is considered ready for launch only when:
- The approved design documentation matches the actual UI.
- All required pages work at mobile, tablet, laptop, and desktop widths.
- Navigation, forms, links, and interactions work.
- The Gmail compose flow behaves as described and does not falsely claim to send email.
- Checkout and delivery are genuinely integrated and tested, or clearly disabled.
- Every downloadable title is rights-approved for the target territories and formats.
- No fake claims, fake reviews, or unverified content remain.
- SEO metadata and technical files are verified.
- Accessibility and performance checks have been run and findings documented.
- Build, lint, type-check, and relevant tests pass, or remaining failures are explicitly disclosed.
- Deployment and maintenance instructions are complete.

Start with **Phase 0 only**. Do not code the website yet. First inspect, understand, research, document, and ask for approval.
"""

data = r"""# DATA.md — Business and Product Source of Truth
## The Better You Library

This file contains the current business brief for the AI coding agent. It is intentionally explicit about what is known, what is a hypothesis, and what must be confirmed. Do not turn assumptions into facts.

---

# 1. Business overview

**Working brand name:** The Better You Library  
**Working tagline:** A better life begins with a better read.  
**Business type:** Digital content / curated ebook bundle  
**Initial target market:** United States  
**Business operator location:** India  
**Initial available budget:** Under ₹5,000 INR  
**Initial acquisition idea:** Meta Ads (Facebook and Instagram), supported by organic content and direct audience validation  
**Primary short-term objective:** Validate demand and generate early sales without spending heavily before the offer, rights, payment and delivery systems are proven.

The business intends to sell a curated digital reading collection focused on personal development, psychology, money, habits, productivity, philosophy, and self-understanding.

This is not intended to be a random folder of PDFs. The value proposition is editorial curation: a thoughtfully organized collection that helps a buyer discover a useful reading path across well-known and less commonly discussed books.

## Critical legal condition

The business must not sell, distribute, host, or bundle copyrighted ebook files unless it has written commercial distribution rights or a properly verified public-domain basis for the exact edition and target territories.

Buying a Kindle, Google Play, Apple Books, paperback, or other consumer copy does **not** grant resale or redistribution rights.

The current title list is a product concept and research shortlist only. It is **not** proof that the business owns distribution rights. Every title is `not_cleared` until documentary evidence is reviewed.

The website must never expose a download link for a title that is not marked `approved`.

---

# 2. Brand positioning

## Positioning statement
A thoughtfully curated digital library for readers who want practical ideas and deeper perspectives on personal growth, human behavior, money, habits, and meaning — bringing familiar classics together with overlooked discoveries.

## Brand personality
- Intelligent, calm, thoughtful.
- Premium but approachable.
- Editorial rather than salesy.
- Curious and discovery-led.
- Honest about what the collection includes.

## Tone of voice
- Clear, confident, warm, and concise.
- Avoid hype, aggressive urgency, and exaggerated self-help promises.
- Do not promise guaranteed wealth, success, happiness, or life transformation.
- Avoid false “banned books” or “secret knowledge” claims.
- “Hidden Shelf” means less commonly discussed or overlooked selections, not censored or prohibited works.

## Visual direction
A premium digital editorial/library experience. It should feel closer to a contemporary independent publisher or curated reading journal than a low-quality ebook download site.

**Working palette hypothesis** (designer may refine after documenting contrast and rationale):
- Deep ink / near-black: `#172033`
- Warm off-white / paper: `#F7F5F0`
- Muted slate: `#667085`
- Warm muted gold accent: `#B58A4A`
- Soft border: `#E6E2DA`
- White surface: `#FFFFFF`

These are starting points, not immutable final tokens. The designer must validate accessible contrast and centralize final values in `docs/DESIGN_TOKENS.md`.

---

# 3. Product and collection structure

## Main product
**The Better You Library — The Iconic 15 + The Hidden Shelf**

Proposed offer: a curated collection of 29 books, subject to rights clearance, format availability, editorial quality, and commercial feasibility.

### Collection A: THE ICONIC 15
1. *Atomic Habits* — James Clear
2. *The 48 Laws of Power* — Robert Greene
3. *Rich Dad Poor Dad* — Robert T. Kiyosaki
4. *The Psychology of Money* — Morgan Housel
5. *How to Win Friends and Influence People* — Dale Carnegie
6. *Think and Grow Rich* — Napoleon Hill
7. *The 7 Habits of Highly Effective People* — Stephen R. Covey
8. *The Power of Now* — Eckhart Tolle
9. *The Subtle Art of Not Giving a F*ck* — Mark Manson
10. *Deep Work* — Cal Newport
11. *Mindset* — Carol S. Dweck
12. *Man's Search for Meaning* — Viktor E. Frankl
13. *The Power of Habit* — Charles Duhigg
14. *The Four Agreements* — Don Miguel Ruiz
15. *Can't Hurt Me* — David Goggins

### Collection B: THE HIDDEN SHELF
16. *The Crowd: A Study of the Popular Mind* — Gustave Le Bon
17. *The Denial of Death* — Ernest Becker
18. *The Elephant in the Brain* — Kevin Simler and Robin Hanson
19. *The Scout Mindset* — Julia Galef
20. *Mistakes Were Made (But Not by Me)* — Carol Tavris and Elliot Aronson
21. *The Righteous Mind* — Jonathan Haidt
22. *Four Thousand Weeks* — Oliver Burkeman
23. *The Art of Money Getting* — P. T. Barnum
24. *As a Man Thinketh* — James Allen
25. *How to Live on 24 Hours a Day* — Arnold Bennett
26. *Self-Help* — Samuel Smiles
27. *Meditations* — Marcus Aurelius
28. *The Enchiridion* — Epictetus
29. *The Practice of the Presence of God* — Brother Lawrence

## Important title-list note
The 29 titles above are a working editorial shortlist. Some are modern copyrighted books and many older titles may have edition, translation, annotation, or territory-specific rights issues. Do not assume the full title list can legally be bundled.

The business owner may later replace titles with licensed independent works, verified public-domain editions, original reading guides, or other legally distributable content. Do not silently alter the list; propose substitutions for approval.

## Potential product value-adds (not yet confirmed)
- Curated reading order / reading paths.
- Original short reading guides written by the business.
- Reading tracker or progress planner.
- Topic/category index.
- “Start here” guide for different reader goals.
- A clean, searchable library catalogue.

These are ideas, not promised product inclusions until owner approval and production.

---

# 4. Target customer hypotheses

Primary initial market: US adults interested in personal development and reading.

Potential segments to validate:
- Readers who want a curated starting point instead of choosing books one by one.
- Habit and productivity enthusiasts.
- Readers interested in psychology and human behavior.
- Personal finance beginners.
- People exploring philosophy, meaning, and self-reflection.
- Gift buyers looking for a digital reading collection.

These are audience hypotheses, not validated customer research. The AI agent should research likely search intent, competitor positioning, customer objections, and alternatives, then report findings with sources.

## Likely customer questions
- Are these complete books or summaries?
- Which file formats are included?
- Can I read on a phone, tablet, Kindle, or computer?
- Is access permanent or time-limited?
- How is the collection delivered?
- Are the books legally licensed?
- What happens if a file does not open?
- Is there a refund policy for digital downloads?
- Are all 29 titles included at launch?
- Is the listed price a one-time payment or subscription?

The website must answer only what the owner has confirmed. Unconfirmed details must be flagged for owner input.

---

# 5. Pricing and commercial assumptions

**Proposed introductory price hypothesis:** USD $9.99  
**Proposed standard price hypothesis:** USD $14.99

These prices are unvalidated and must not be published as final until the owner confirms:
- The actual number of legally distributable titles.
- Whether the bundle contains complete books, licensed ebooks, original guides, or a mix.
- Payment provider availability for an India-based merchant selling to US customers.
- Platform and card-processing fees.
- Currency conversion and payout costs.
- Any author/publisher royalties or revenue shares.
- Refunds, chargebacks, taxes, and customer support costs.

Do not create fake discounts, crossed-out prices, countdown timers, or scarcity messaging.

## Unit economics to research
Calculate contribution margin using actual current provider fees:
- Gross selling price.
- Payment processing / platform fee.
- Currency conversion and payout costs.
- Rights-holder royalty or licence allocation.
- Refund / chargeback allowance.
- Advertising acquisition cost.
- Net contribution per sale.

Do not assume paid Meta Ads will be profitable. With a low-ticket product, customer acquisition cost can easily exceed the margin. Recommend organic demand validation and small controlled tests before increasing ad spend.

---

# 6. Geography, operations, and budget

- Seller/operator is based in India.
- Initial intended buyers are in the United States.
- Budget ceiling for initial validation: under ₹5,000 INR.
- Keep infrastructure and tools inexpensive.
- Do not commit to a paid subscription or recurring cost without owner approval.
- Check official, current documentation for merchant eligibility, international payments, USD checkout, settlement, refunds, and payout to India.
- Do not assume a platform supports this specific seller account or business type without verifying it.

The owner has considered using Meta Ads. The website should be designed to support ad landing traffic, clear product messaging, fast loading, trustworthy policy information, and measurable conversion events where lawful and configured with appropriate consent.

Do not install tracking pixels or transmit personal data until the owner approves the tracking plan and privacy disclosures.

---

# 7. Website goals

The website should:
1. Explain the brand and curation concept quickly.
2. Show the two collections clearly.
3. Help visitors understand exactly what is included.
4. Build trust through transparency, rights clarity, useful FAQs, and professional design.
5. Convert qualified visitors into buyers once checkout and delivery are genuinely configured.
6. Let visitors contact the business easily.
7. Work exceptionally well on mobile, tablet, laptop, and desktop.
8. Be structured for technical SEO and future content growth.
9. Be maintainable by a small founder-led team.

## Core conversion journey
Meta Ad / organic content → landing page → collection overview → product details / FAQ → checkout → verified payment → secure delivery → support.

If checkout or delivery is not configured, the site must not pretend this journey is live. Use a clearly labelled waitlist, interest form, or “launch updates” CTA only if the owner approves it.

---

# 8. Contact form and email destination

**Business contact / support email:** NOT PROVIDED — OWNER MUST SUPPLY THE EXACT ADDRESS.

Do not use a guessed email address. Do not assume the account used for brand registration is the customer-support inbox.

## Required contact form fields
- Name.
- Email address.
- Subject or reason for contact.
- Message.

## Required behavior
After successful client-side validation, open a Gmail compose window with:
- Recipient: the exact owner-approved support email.
- Subject: a useful subject containing the selected reason or “Website enquiry”.
- Body: name, sender email, reason, and message.

The user must review and click Send in Gmail. The website cannot send the email automatically using only a Gmail compose link. Clearly explain this next to the form or in the success state.

If Gmail cannot open, offer a `mailto:` fallback and a copyable message. Do not tell the visitor their message was sent.

---

# 9. Content, assets, and intellectual property

- No official book cover images have been supplied in this brief.
- Do not scrape or reuse publisher cover art without permission.
- Do not generate fake covers that look like official editions.
- Use original editorial graphics, abstract reading-related visuals, or properly licensed stock imagery until approved assets are supplied.
- Use only original descriptions written for the website or descriptions the business has permission to use.
- Do not reproduce book chapters, scans, or substantial excerpts.
- Do not imply endorsement by authors or publishers.

For every title, maintain a rights register. Suggested fields:
`id`, `title`, `author`, `edition`, `publication_year`, `territories`, `rights_basis`, `licence_evidence`, `formats_allowed`, `bundle_allowed`, `cover_rights`, `marketing_excerpt_rights`, `reviewed_by`, `reviewed_at`, `status`.

Permitted public statuses:
- `draft`
- `rights_review`
- `approved`
- `blocked`

Only `approved` titles can be included in a live purchase or digital delivery.

---

# 10. Business facts that remain unknown

The AI agent must list these as owner questions in Phase 0 and must not invent answers:

1. Exact legal business name to display, if any.
2. Exact customer-support email address.
3. Public business mailing address or registered address, if required for policy pages.
4. Whether a domain has already been purchased and the exact domain.
5. Final logo and approved brand assets.
6. Whether all 29 titles will be included, or whether the list will be revised after rights review.
7. Rights evidence and permitted territories/formats for every title.
8. Whether the product is complete ebooks, summaries, original guides, or a combination.
9. Exact delivery method and whether access is permanent or time-limited.
10. Final product price and whether any launch price is approved.
11. Payment provider and verified merchant eligibility for an India-based seller selling in USD.
12. Refund and cancellation policy.
13. Privacy policy details: data collected, retention, processors, analytics, and customer support process.
14. Whether a waitlist should be available before checkout is ready.
15. Whether the owner wants a blog/editorial section at launch.
16. Whether Meta Pixel, Conversions API, Google Analytics, or other analytics are approved.

---

# 11. Owner's success criteria

The owner expects:
- A premium, modern, clean, editorial UI/UX.
- A fully responsive website across mobile, tablet, laptop, and desktop.
- Clear design and UX documentation before coding.
- A centralized design token system.
- Good code structure and reusable components.
- Strong SEO foundations.
- Accessibility and performance considered from the beginning.
- A working contact form that opens a prefilled Gmail compose draft.
- Proper testing and honest QA reporting.
- Work delivered in multiple phases, with the AI agent stopping after each phase and asking permission before moving to the next.

The owner does **not** want the agent to rush into coding without understanding the business, researching the requirements, documenting the design, and planning the architecture.
"""

(base / "PROMPT.md").write_text(prompt, encoding="utf-8")
(base / "DATA.md").write_text(data, encoding="utf-8")

# Also place individual copies in /mnt/data for simple download links.
Path("/mnt/data/PROMPT.md").write_text(prompt, encoding="utf-8")
Path("/mnt/data/DATA.md").write_text(data, encoding="utf-8")

print("Created:")
print("/mnt/data/PROMPT.md")
print("/mnt/data/DATA.md")
