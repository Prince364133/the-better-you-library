import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { HeroDeviceShowcase } from "@/components/visuals/HeroDeviceShowcase";
import {
  ClassicWisdomShowcaseSection,
  ComparisonSection,
  DeliveryWorkflowSection,
  FaqAndFinalCtaSections,
  HiddenShelfShowcaseSection,
  IconicShowcaseSection,
  NextChapterVideoSection,
  ReadingPsychologySection,
  SixThemesSection,
} from "@/components/sections/HomeShowcaseSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebSiteSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.brandName} — All 33 Curated Personal-Growth Ebooks`,
  description:
    "Start 2027 with 33 curated self-help, deep psychology, and classic mindset ebooks in English & Hindi PDF + EPUB editions for ₹199.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildWebSiteSchema()} />

      {/* 1. Responsive Editorial Burgundy-Crimson Hero */}
      <section className="relative overflow-x-clip bg-[radial-gradient(ellipse_at_top,#7A1820_0%,#4B0D13_58%,#2B0609_100%)] pt-6 text-[var(--color-ink-inverse)] md:py-10 lg:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_center,rgba(253,226,184,0.16)_0%,transparent_70%)]"
        />
        <Container className="relative grid items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-12">
          <div className="flex flex-col items-center space-y-3 text-center md:col-span-6 md:items-start md:space-y-4 md:text-left">
            <h1 className="max-w-[18ch] font-serif text-[length:var(--text-display)] font-semibold leading-[var(--leading-display)] tracking-tight text-white">
              A better life begins with{" "}
              <span className="italic text-[#FDE2B8]">a better read.</span>
            </h1>

            <p className="max-w-[44ch] text-sm font-medium leading-relaxed text-[#FDE2B8]/95 sm:text-base">
              Start your 2027 year with focused ebook reading — build better
              habits, sharper mindset, and lasting clarity with all 33 ebooks.
            </p>
          </div>

          <div className="md:col-span-6">
            <HeroDeviceShowcase />
          </div>
        </Container>
      </section>

      {/* 2. Psychological Reading Motivation Section */}
      <ReadingPsychologySection />

      {/* 3. Collection 01: All 15 Iconic Self-Help Ebooks */}
      <IconicShowcaseSection />

      {/* 4. Collection 02: All 14 Hidden Shelf Ebooks */}
      <HiddenShelfShowcaseSection />

      {/* 5. Classic Mind & Wealth Editions (4 Ebooks) */}
      <ClassicWisdomShowcaseSection />

      {/* 6. Six Thematic Pillars */}
      <SixThemesSection />

      {/* 7. How Digital Ebook Delivery & Reading Works */}
      <DeliveryWorkflowSection />

      {/* 8. Step Into 2027 — HLS Video Story */}
      <NextChapterVideoSection />

      {/* 9. Comparison Table: Curated vs Mega-Bundles */}
      <ComparisonSection />

      {/* 10. Practical FAQ Preview + Video + Final CTA */}
      <FaqAndFinalCtaSections />
    </>
  );
}
