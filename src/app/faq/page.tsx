import type { Metadata } from "next";
import Image from "next/image";
import { faqEntries } from "@/data/faqs";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { BuyAllCheckoutButton } from "@/components/checkout/DirectCheckoutProvider";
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

      <Container className="space-y-8">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="max-w-[66ch] space-y-4 border-b border-[var(--color-border-subtle)] pb-6">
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

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-8">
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
          </div>

          <aside className="mx-auto w-full max-w-[320px] space-y-4 lg:sticky lg:top-24 lg:col-span-4 lg:max-w-full">
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[#0E1A2B] shadow-[var(--shadow-card)]">
              <Image
                src="/images/showcase/stop-scrolling-mobile-story.png"
                alt="Stop Scrolling, Start Growing — The Ultimate 33+ Ebook Collection for Only ₹799, Read on Phone, Tablet, Laptop & Kindle in Instant PDF and EPUB formats"
                width={756}
                height={1344}
                sizes="(max-width: 1024px) 320px, 360px"
                className="aspect-[756/1344] h-auto w-full object-cover"
              />
            </div>

            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-4 text-center shadow-[var(--shadow-card)]">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                Offer: <span className="line-through">₹1,999</span> → ₹799
              </p>
              <div className="mt-2">
                <BuyAllCheckoutButton size="md" fullWidth>
                  Buy All 33 Ebooks — ₹799
                </BuyAllCheckoutButton>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </SectionWrapper>
  );
}
