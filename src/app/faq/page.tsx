import type { Metadata } from "next";
import { faqEntries } from "@/data/faqs";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions — Formats, Devices & Licensing",
  description:
    "Clear answers on EPUB and PDF reading, Kindle/iPad/phone compatibility, licensing transparency, and digital delivery.",
  path: "/faq",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "FAQ" },
] as const;

export default function FaqPage() {
  const accordionItems = faqEntries.map((entry) => ({
    id: entry.id,
    question: entry.question,
    answer: entry.answer,
    meta:
      entry.confirmationStatus === "pending_owner_input"
        ? "Status: Draft term pending final owner confirmation"
        : `Topic: ${entry.category}`,
  }));

  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />

      <Container variant="reading" className="space-y-8">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="space-y-4 border-b border-[var(--color-border-subtle)] pb-6">
          <Badge tone="brand">Reader &amp; Licensing Guide</Badge>
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            Frequently Asked Questions
          </h1>
          <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
            Straightforward answers covering digital reading formats, Send to
            Kindle transfers, dual-jurisdiction copyright checks, and pending
            owner launch terms.
          </p>
        </header>

        <Accordion items={accordionItems} defaultOpenFirst />

        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-6">
          <h2 className="font-serif text-xl font-semibold text-[var(--color-ink-primary)]">
            Still have a format, licensing, or launch question?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            Inspect the live title-by-title rights status inside the library
            explorer or visit our pre-launch contact page.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Contact Us</ButtonLink>
            <ButtonLink href="/library" variant="secondary">
              Browse Rights Ledger
            </ButtonLink>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
