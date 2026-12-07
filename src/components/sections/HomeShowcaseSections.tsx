import { CheckCircle2, Globe, Laptop, XCircle } from "lucide-react";
import { libraryCatalog } from "@/data/books";
import { faqEntries } from "@/data/faqs";
import { supportedReadingDevices } from "@/data/packages";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { BundlesShowcaseGrid } from "@/components/bundle/BundlesShowcaseGrid";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { CurriculumMatrixVisual } from "@/components/visuals/CurriculumMatrixVisual";
import { HomeInteractiveBookStrip } from "./HomeInteractiveBookStrip";

const ICONIC_SHOWCASE_IDS = ["iconic-01", "iconic-04", "iconic-07", "iconic-13"];
const HIDDEN_SHOWCASE_IDS = ["hidden-16", "hidden-17", "hidden-24", "hidden-26"];

function pickBooksByIds(ids: readonly string[]) {
  return ids
    .map((id) => libraryCatalog.find((book) => book.id === id))
    .filter((book): book is NonNullable<typeof book> => Boolean(book));
}

export function TrustFactsStrip() {
  const pillars = [
    {
      eyebrow: "Structured Curation",
      title: "3 Curated Bundles",
      detail: "15 Top Self-Help (₹499), 14 Deep Psychology (₹999), or All 29 (₹1,499).",
    },
    {
      eyebrow: "Device Freedom",
      title: "PDF + EPUB Formats",
      detail: "Clean layouts for Mobile, Kindle, Apple Books, Kobo, and PC.",
    },
    {
      eyebrow: "Bilingual Editions",
      title: "English & Hindi Toggle",
      detail: "Select English or Hindi edition preferences inside every book & bundle.",
    },
    {
      eyebrow: "Instant Automation",
      title: "Email Delivery Ready",
      detail: "Direct checkout to Thank You confirmation & inbox fulfillment.",
    },
  ] as const;

  return (
    <SectionWrapper
      surface="subtle"
      spacing="compact"
      className="overflow-hidden border-y border-[var(--color-border-subtle)]"
    >
      <div className="mx-auto w-full max-w-[1440px] overflow-hidden">
        <div className="marquee-track">
          <div className="flex shrink-0 gap-4 pr-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="w-[250px] shrink-0 space-y-1 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-4 shadow-[var(--shadow-card)] sm:w-[290px]"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                  {pillar.eyebrow}
                </p>
                <p className="font-serif text-base font-semibold text-[var(--color-ink-primary)] sm:text-lg">
                  {pillar.title}
                </p>
                <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)] sm:text-sm">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4">
            {pillars.map((pillar) => (
              <div
                key={`${pillar.title}-dup`}
                className="w-[250px] shrink-0 space-y-1 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-4 shadow-[var(--shadow-card)] sm:w-[290px]"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                  {pillar.eyebrow}
                </p>
                <p className="font-serif text-base font-semibold text-[var(--color-ink-primary)] sm:text-lg">
                  {pillar.title}
                </p>
                <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)] sm:text-sm">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

export function BundlesShowcaseSection() {
  return (
    <SectionWrapper surface="canvas" className="overflow-hidden">
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[64ch] space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              Three Complete Editions • Up to 55% OFF
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
              Choose a 15-Book, 14-Book, or Complete 29-Book Bundle
            </h2>
          </div>
          <ButtonLink href="/bundle" variant="secondary">
            Compare All 3 Bundles
          </ButtonLink>
        </div>

        <BundlesShowcaseGrid isHome />
      </Container>
    </SectionWrapper>
  );
}

export function IconicShowcaseSection() {
  const showcaseBooks = pickBooksByIds(ICONIC_SHOWCASE_IDS);

  return (
    <SectionWrapper surface="card">
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[60ch] space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              Collection 01 • Top Self-Help (₹499 Bundle)
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
              The Iconic 15
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
              The books that shaped modern personal development—click any card
              to inspect takeaways, page notes, and switch English / Hindi.
            </p>
          </div>
          <ButtonLink href="/bundle/iconic-15-pack" variant="secondary">
            Explore 15-Book Bundle (₹499)
          </ButtonLink>
        </div>

        <HomeInteractiveBookStrip books={showcaseBooks} variant="light" />
      </Container>
    </SectionWrapper>
  );
}

export function HiddenShelfShowcaseSection() {
  const showcaseBooks = pickBooksByIds(HIDDEN_SHOWCASE_IDS);

  return (
    <SectionWrapper surface="forest">
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[62ch] space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-light)]">
              Collection 02 • Hidden Shelf Deep Psychology (₹999 Bundle)
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)] text-[var(--color-ink-inverse)]">
              The Hidden Shelf
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-inverse-warm)]/90">
              “Some books entertain you. Others change the questions you ask.”
              Timeless Stoic notebooks, crowd psychology, and deeper psychological
              reads curated alongside modern classics.
            </p>
          </div>
          <ButtonLink href="/bundle/hidden-shelf-pack" variant="gold">
            Explore 14-Book Bundle (₹999)
          </ButtonLink>
        </div>

        <HomeInteractiveBookStrip books={showcaseBooks} variant="forest" />
      </Container>
    </SectionWrapper>
  );
}

export function SixThemesSection() {
  return (
    <SectionWrapper surface="canvas">
      <Container className="space-y-8">
        <div className="max-w-[64ch] space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
            Structured Curriculum
          </p>
          <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
            Six balanced pillars across 29 planned slots
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
            Instead of an overwhelming archive, every shortlisted slot serves one
            of six everyday domains—choose any pillar to filter matching titles.
          </p>
        </div>

        <CurriculumMatrixVisual />
      </Container>
    </SectionWrapper>
  );
}

export function DeliveryWorkflowSection() {
  const steps = [
    {
      num: "01",
      title: "Pick Your Reading Path",
      detail:
        "Inspect included public-domain & licensed editions transparently across all 6 growth pillars.",
    },
    {
      num: "02",
      title: "Verified Checkout & Folder Access",
      detail:
        "Once launch clears, 180 Pay verifies payment server-side and unlocks organized EPUB + PDF folders.",
    },
    {
      num: "03",
      title: "Read Across Any Device",
      detail:
        "Send EPUB files wirelessly to Kindle, open inside Apple Books or Kobo, or read clean PDFs on desktop.",
    },
  ] as const;

  return (
    <SectionWrapper surface="card">
      <Container className="space-y-10">
        <div className="max-w-[60ch] space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
            How Digital Delivery Works
          </p>
          <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
            Three quiet steps from shelf to e-reader
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/70 p-6"
            >
              <span className="font-mono text-xs font-bold tabular-nums text-[var(--color-accent-gold-ink)]">
                STEP {step.num}
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[var(--color-ink-primary)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/65 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--color-ink-primary)]">
            <Laptop aria-hidden="true" className="h-4 w-4 text-[var(--color-brand-primary)]" />
            <span>Tested Compatibility Targets</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportedReadingDevices.map((device) => (
              <div key={device.name} className="space-y-1">
                <p className="text-sm font-semibold text-[var(--color-ink-primary)]">
                  {device.name}
                </p>
                <p className="font-mono text-xs text-[var(--color-brand-primary)]">
                  {device.format}
                </p>
                <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                  {device.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

export function ComparisonSection() {
  const rows = [
    {
      criterion: "Volume & Signal Quality",
      megabundle: "1,000+ random, repetitive PDF files dumped in nested folders.",
      betterYou: "Small, structured curriculum across 6 deliberate growth themes.",
    },
    {
      criterion: "Format & E-Reader QA",
      megabundle: "Broken scans, missing chapters, and unreadable phone margins.",
      betterYou: "Reflowable EPUB + clean PDF organized for Kindle, Apple Books, and Kobo.",
    },
    {
      criterion: "Language & Bundle Flexibility",
      megabundle: "Single messy dump with no language options or structured packages.",
      betterYou: "15-book, 14-book & 29-book INR bundles with English & Hindi selection.",
    },
    {
      criterion: "Rights & Verification",
      megabundle: "Unauthorized pirated bestsellers packaged without permission.",
      betterYou: "Dual-jurisdiction title review—unapproved titles stay non-downloadable.",
    },
  ] as const;

  return (
    <SectionWrapper surface="subtle">
      <Container className="space-y-8">
        <div className="max-w-[64ch] space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
            Why Curated Over Bloat
          </p>
          <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
            Focused editorial library vs. uncurated mega-bundles
          </h2>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Comparison between generic mega-bundles and The Better You Library"
          className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] shadow-[var(--shadow-card)]"
        >
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/70">
                <th scope="col" className="px-5 py-4 font-semibold text-[var(--color-ink-primary)]">
                  Evaluation Dimension
                </th>
                <th scope="col" className="px-5 py-4 font-semibold text-[var(--color-ink-secondary)]">
                  Typical 1,000-PDF Dumps
                </th>
                <th scope="col" className="bg-[var(--color-surface-brand-tint)]/75 px-5 py-4 font-semibold text-[var(--color-brand-primary)]">
                  The Better You Library
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {rows.map((row) => (
                <tr key={row.criterion}>
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-semibold text-[var(--color-ink-primary)]"
                  >
                    {row.criterion}
                  </th>
                  <td className="px-5 py-4 align-top text-[var(--color-ink-secondary)]">
                    <span className="inline-flex items-start gap-2">
                      <XCircle
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-status-error-fg)]"
                      />
                      <span>{row.megabundle}</span>
                    </span>
                  </td>
                  <td className="bg-[var(--color-surface-brand-tint)]/35 px-5 py-4 align-top text-[var(--color-ink-primary)]">
                    <span className="inline-flex items-start gap-2">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-primary)]"
                      />
                      <span>{row.betterYou}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </SectionWrapper>
  );
}

export function FaqAndFinalCtaSections() {
  const previewFaqs = faqEntries.slice(0, 6).map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
    meta:
      item.confirmationStatus === "pending_owner_input"
        ? "Status: Pending final owner policy confirmation"
        : undefined,
  }));

  return (
    <>
      <SectionWrapper surface="canvas">
        <Container variant="reading" className="space-y-8">
          <div className="space-y-2 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              Common Questions
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
              Clarity before you explore the shelf
            </h2>
          </div>

          <Accordion items={previewFaqs} defaultOpenFirst />

          <div className="text-center">
            <ButtonLink href="/faq" variant="secondary">
              Read All FAQs &amp; Device Notes
            </ButtonLink>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper surface="forest">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-[56ch] space-y-3">
            <Badge tone="gold">
              <Globe className="h-3 w-3" />
              <span>English &amp; Hindi • PDF + EPUB</span>
            </Badge>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)] text-[var(--color-ink-inverse)]">
              Ready to inspect every title and format specification?
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-inverse-warm)]/90">
              Browse all 29 shortlist slots + public-domain candidates transparently,
              evaluate device compatibility, or connect about independent author
              licensing.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/library" variant="gold" size="lg">
              Browse Full Catalog
            </ButtonLink>
            <ButtonLink href="/bundle" variant="secondary" size="lg">
              Offer &amp; Formats
            </ButtonLink>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
