import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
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
} from "@/components/sections/HomeShowcaseSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebSiteSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.brandName} — Curated Personal-Growth Ebooks & Guides`,
  description:
    "Discover a curated personal-growth digital ebook library combining iconic foundations and overlooked classics, organized into 6 themes for PDF & EPUB reading.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildWebSiteSchema()} />

      {/* 1. Alive Editorial Burgundy-Crimson Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#7A1820_0%,#4B0D13_58%,#2B0609_100%)] pt-6 pb-12 text-[var(--color-ink-inverse)] sm:pt-8 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_center,rgba(253,226,184,0.16)_0%,transparent_70%)]"
        />
        <Container className="relative flex flex-col items-center gap-5 text-center sm:gap-6">
          <h1 className="max-w-[20ch] font-serif text-[length:var(--text-display)] font-semibold leading-[var(--leading-display)] tracking-tight text-white">
            A better life begins with{" "}
            <span className="italic text-[#FDE2B8]">a better read.</span>
          </h1>

          <div className="w-full max-w-[540px]">
            <HeroDeviceShowcase />
          </div>

          <ButtonLink href="/bundle" variant="gold" size="lg">
            Explore 4 Ebook Bundles (₹199 – ₹1,499)
          </ButtonLink>
        </Container>
      </section>

      {/* 2. Controllable Auto-Scrolling Ebook Bundles Row (35% OFF / 40% OFF / 55% OFF) */}
      <BundlesShowcaseSection />

      {/* 3. Collection 01: The Iconic 15 */}
      <IconicShowcaseSection />

      {/* 4. Collection 02: The Hidden Shelf */}
      <HiddenShelfShowcaseSection />

      {/* 5. Six Thematic Pillars */}
      <SixThemesSection />

      {/* 6. How Digital Ebook Delivery & Reading Works */}
      <DeliveryWorkflowSection />

      {/* 7. Comparison Table: Curated vs Mega-Bundles */}
      <ComparisonSection />

      {/* 8. Practical FAQ Preview + Final CTA */}
      <FaqAndFinalCtaSections />
    </>
  );
}
