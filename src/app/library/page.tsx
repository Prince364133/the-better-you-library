import type { Metadata } from "next";
import Image from "next/image";
import { libraryCatalog } from "@/data/books";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { BuyAllCheckoutButton } from "@/components/checkout/DirectCheckoutProvider";
import { LibraryExplorer } from "@/components/library/LibraryExplorer";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Browse the Library — The Iconic 15 & The Hidden Shelf",
  description:
    "Explore all curated self-help and deep psychology ebooks in English and Hindi.",
  path: "/library",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Library Catalog" },
] as const;

export default function LibraryPage() {
  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />
      <JsonLd
        data={buildCollectionPageSchema(
          libraryCatalog.length,
          "Curated personal-growth library featuring The Iconic 15 and The Hidden Shelf.",
        )}
      />

      <Container className="space-y-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="grid items-center gap-6 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-4 shadow-[var(--shadow-card)] sm:p-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              33+ Ebooks Collection • Was{" "}
              <span className="line-through">₹1,999</span> Now ₹199 (90% OFF)
            </p>
            <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
              Explore Our Ebook Library
            </h1>
            <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
              Tap any book cover below to preview key themes, choose English or
              Hindi, and unlock all 33 ebooks together at{" "}
              <strong className="font-bold text-[var(--color-brand-primary)]">
                ₹199
              </strong>{" "}
              <span className="text-xs font-semibold line-through text-[var(--color-ink-secondary)]">
                ₹1,999
              </span>
              .
            </p>
            <div className="pt-1">
              <BuyAllCheckoutButton size="md">
                Buy All 33 Ebooks — ₹199
              </BuyAllCheckoutButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="-mx-4 -mb-4 overflow-hidden bg-[#160A0B] sm:mx-0 sm:mb-0 sm:rounded-[var(--radius-lg)] sm:border sm:border-[var(--color-border-subtle)]">
              <Image
                src="/images/showcase/stop-scrolling-start-growing-wide-199.jpg"
                alt="Stop Scrolling, Start Growing — 33+ Ebooks Collection across Mindset, Productivity, Habits, Confidence, Career Growth, and Money Management for ₹199 Only"
                width={1024}
                height={576}
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="aspect-[1024/576] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <LibraryExplorer />
      </Container>
    </SectionWrapper>
  );
}
