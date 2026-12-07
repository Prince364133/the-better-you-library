import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { BuyAllCheckoutButton } from "@/components/checkout/DirectCheckoutProvider";
import { HeroDeviceShowcase } from "@/components/visuals/HeroDeviceShowcase";
import {
  ClassicWisdomShowcaseSection,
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
  title: `${siteConfig.brandName} — All 33 Curated Personal-Growth Ebooks`,
  description:
    "Explore all 33 curated self-help, deep psychology, and classic mindset ebooks in English & Hindi PDF + EPUB editions for ₹799.",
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

          <BuyAllCheckoutButton variant="gold" size="lg">
            Buy All 33 Ebooks — ₹799
          </BuyAllCheckoutButton>
        </Container>
      </section>

      {/* 2. Collection 01: All 15 Iconic Self-Help Ebooks */}
      <IconicShowcaseSection />

      {/* 3. Collection 02: All 14 Hidden Shelf Ebooks */}
      <HiddenShelfShowcaseSection />

      {/* 4. Classic Mind & Wealth Editions (4 Ebooks) */}
      <ClassicWisdomShowcaseSection />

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
