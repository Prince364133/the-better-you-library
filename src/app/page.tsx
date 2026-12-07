import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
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
  return (
    <>
      <JsonLd data={buildWebSiteSchema()} />

      {/* 1. Alive Editorial Burgundy-Crimson Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#7A1820_0%,#4B0D13_58%,#2B0609_100%)] pt-5 pb-12 text-[var(--color-ink-inverse)] sm:pt-7 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_center,rgba(253,226,184,0.16)_0%,transparent_70%)]"
        />
        <Container className="relative flex flex-col items-center gap-5 text-center sm:gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FDE2B8]/35 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FDE2B8]">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            <span>English &amp; Hindi • DRM-Free PDF + EPUB</span>
          </div>

          <h1 className="max-w-[20ch] font-serif text-[length:var(--text-display)] font-semibold leading-[var(--leading-display)] tracking-tight text-white">
            A better life begins with{" "}
            <span className="italic text-[#FDE2B8]">a better read.</span>
          </h1>

          <div className="w-full max-w-[540px]">
            <HeroDeviceShowcase />
          </div>

          <ButtonLink href="/bundle" variant="gold" size="lg">
            Explore 3 Bundles (₹499 – ₹1,499)
          </ButtonLink>
        </Container>
      </section>

      {/* 2. Auto-Scrolling Verifiable Facts Row */}
      <TrustFactsStrip />

      {/* 3. Auto-Scrolling Bundles Row (35% OFF / 40% OFF / 55% OFF) */}
      <BundlesShowcaseSection />

      {/* 4. Collection 01: The Iconic 15 */}
      <IconicShowcaseSection />

      {/* 5. Collection 02: The Hidden Shelf */}
      <HiddenShelfShowcaseSection />

      {/* 6. Six Thematic Pillars */}
      <SixThemesSection />

      {/* 7. How Digital Delivery & Reading Works */}
      <DeliveryWorkflowSection />

      {/* 8. Comparison Table: Curated vs Mega-Bundles */}
      <ComparisonSection />

      {/* 9. Practical FAQ Preview + Final CTA */}
      <FaqAndFinalCtaSections />
    </>
  );
}
