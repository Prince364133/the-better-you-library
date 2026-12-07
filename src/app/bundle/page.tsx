import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { BundlesShowcaseGrid } from "@/components/bundle/BundlesShowcaseGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Bundles & INR Packages",
  description:
    "Explore our 3 digital book bundles (₹499, ₹999, ₹1,499) in English & Hindi PDF + EPUB.",
  path: "/bundle",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Bundles & Formats" },
] as const;

export default function BundlePage() {
  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />

      <Container className="space-y-10">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="max-w-[66ch]">
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            Choose Your Library Bundle
          </h1>
        </header>

        <section aria-labelledby="bundles-grid-heading" className="space-y-6">
          <h2
            id="bundles-grid-heading"
            className="font-serif text-2xl font-semibold text-[var(--color-ink-primary)]"
          >
            Available Bundle Packages
          </h2>

          <BundlesShowcaseGrid />
        </section>
      </Container>
    </SectionWrapper>
  );
}
