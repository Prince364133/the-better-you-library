import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getCollectionCounts, libraryCatalog } from "@/data/books";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ButtonLink } from "@/components/ui/Button";
import { HeroDeviceShowcase } from "@/components/visuals/HeroDeviceShowcase";
import {
  BundlesShowcaseSection,
  ComparisonSection,
  DeliveryWorkflowSection,
  FaqAndFinalCtaSections,
  HiddenShelfShowcaseSection,
  IconicShowcaseSection,
  SixThemesSection,
  TrustFactsStrip,
} from "@/components/sections/HomeShowcaseSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebSiteSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.brandName} — Curated Personal-Growth Ebooks & Guides`,
  description:
    "Discover a curated personal-growth digital library combining iconic foundations and overlooked classics, organized into 6 themes for PDF & EPUB reading.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const counts = getCollectionCounts(libraryCatalog);

  return (
    <>
      <JsonLd data={buildWebSiteSchema()} />

      {/* 1. Editorial Hero */}
      <SectionWrapper surface="canvas" spacing="spacious">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <h1 className="font-serif text-[length:var(--text-display)] font-semibold leading-[var(--leading-display)] tracking-tight text-[var(--color-ink-primary)]">
                {siteConfig.tagline}
              </h1>

              <p className="max-w-[58ch] text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
                {siteConfig.secondaryTagline} Built around six structured themes
                in clean, DRM-free <strong>PDF + EPUB</strong> editions—designed
                to replace bloated 1,000-file archives with calm, deliberate
                reading.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <ButtonLink href="/bundle" size="lg">
                  Explore 3 Bundles (₹499 – ₹1,499)
                </ButtonLink>
                <ButtonLink href="/library" variant="secondary" size="lg">
                  Browse All {counts.totalShortlist} Books
                </ButtonLink>
              </div>

              <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                One-time bundles • Interactive English &amp; Hindi edition toggle
                on every book • Clean DRM-free PDF &amp; EPUB.
              </p>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <HeroDeviceShowcase />
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* 3. Verifiable Facts Strip */}
      <TrustFactsStrip />

      {/* 3B. Three Clickable INR Bundles (₹499 / ₹999 / ₹1,499) */}
      <BundlesShowcaseSection />

      {/* 4. Collection 01: The Iconic 15 */}
      <IconicShowcaseSection />

      {/* 5. Collection 02: The Hidden Shelf (Editorial Crimson Showcase Band) */}
      <HiddenShelfShowcaseSection />

      {/* 6. Six Thematic Pillars */}
      <SixThemesSection />

      {/* 7. How Digital Delivery & Reading Works */}
      <DeliveryWorkflowSection />

      {/* 8. Comparison Table: Curated vs Mega-Bundles */}
      <ComparisonSection />

      {/* 11. Practical FAQ Preview + Final CTA */}
      <FaqAndFinalCtaSections />
    </>
  );
}
