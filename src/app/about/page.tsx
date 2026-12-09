import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Curation Philosophy",
  description:
    "Learn why we curate focused, dual-jurisdiction cleared reading paths instead of 1,000-file PDF mega-dumps.",
  path: "/about",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About & Curation Philosophy" },
] as const;

export default function AboutPage() {
  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />

      <Container variant="reading" className="space-y-8">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="space-y-4 border-b border-[var(--color-border-subtle)] pb-6">
          <Badge tone="brand">Editorial Philosophy</Badge>
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            Why we build a small, honest reading library instead of mega-bundles
          </h1>
          <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
            More unread files rarely produce better habits.{" "}
            <strong>The Better You Library</strong> begins with a simpler premise:
            organize classic foundations and overlooked philosophical works into
            calm themes people actually finish.
          </p>
        </header>

        <div className="-mx-4 overflow-hidden bg-[#1D0B0A] shadow-[var(--shadow-card)] sm:mx-0 sm:rounded-[var(--radius-xl)] sm:border sm:border-[var(--color-border-subtle)]">
          <Image
            src="/images/showcase/dont-repeat-2026-crossroads-wide-199.jpg"
            alt="Don't Repeat Your 2026 — Make 2027 the year you finally invest in yourself with 33+ Personal Development Ebooks across Knowledge, Productivity, Confidence, Money Management, and Personal Growth at Just ₹199"
            width={1024}
            height={682}
            priority
            sizes="(max-width: 768px) 100vw, 720px"
            className="aspect-[1024/682] h-auto w-full object-cover"
          />
        </div>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink-primary)]">
            Two Shelves With One Reading Purpose
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
            Mainstream bestsellers often give practical starting vocabulary—yet
            quiet, older essays and Stoic notebooks examine why those same habits
            fail under stress, distraction, or social pressure. Pairing{" "}
            <em>The Iconic 15</em> shortlist concepts alongside{" "}
            <em>The Hidden Shelf</em> creates dialogue between modern craft and
            long-tested philosophical steadiness.
          </p>
          <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
            We explicitly avoid calling overlooked classics “banned” or
            “censored.” Nothing on our shelf needs manufactured drama—calm
            clarity ages far better.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink-primary)]">
            Dual-Jurisdiction Legal Integrity (US + India)
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
            Because this storefront is operated from India for US readers, every
            single title must clear copyright rules in{" "}
            <strong>both jurisdictions</strong> before release:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--color-ink-secondary)]">
            <li>
              <strong>Verified pre-1931 public domain editions</strong> in the
              United States combined with expired author life + 60 years terms
              under the Indian Copyright Act (Section 22).
            </li>
            <li>
              <strong>Explicit written commercial licenses</strong> from
              publishers or independent authors on modern titles before any
              download file is ever packaged.
            </li>
            <li>
              <strong>Original brand material</strong> written directly by our
              editorial team (companion guides, reading trackers, planners).
            </li>
          </ul>
        </section>

        <Alert tone="info" title="Open to Independent Author Partnerships">
          If you are an independent personal-growth, finance, or psychology
          author interested in curated licensing or revenue-share inclusion inside
          future verified editions, reach out directly through our contact page.
        </Alert>

        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href="/library">Inspect Full Rights Ledger</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Author &amp; Licensing Inquiry
          </ButtonLink>
        </div>
      </Container>
    </SectionWrapper>
  );
}
