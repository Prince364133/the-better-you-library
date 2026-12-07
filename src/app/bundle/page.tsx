import type { Metadata } from "next";
import { Globe, MailCheck, ShieldCheck } from "lucide-react";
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
  { label: "Bundle" },
] as const;

export default function BundlePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />

      {/* Alive Crimson Hero Strip */}
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,#5B0A0F_0%,#2A0407_68%,#190507_100%)] pt-5 pb-10 text-[var(--color-ink-inverse)] sm:pt-7 sm:pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-[320px] w-[620px] -translate-x-1/2 rounded-full bg-[#B58A4A]/20 blur-3xl"
        />

        <Container className="relative z-10 space-y-4">
          <Breadcrumbs items={breadcrumbItems} tone="dark" className="mb-2" />

          <div className="max-w-[66ch] space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FDE2B8]/35 bg-[#8F1D22]/60 px-3.5 py-1 text-xs font-semibold text-[#FDE2B8]">
              Four Ebook Editions • Up to 55% OFF
            </span>

            <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)] text-[var(--color-ink-inverse)]">
              Choose Your Ebook Bundle
            </h1>

            <p className="text-sm leading-relaxed text-[#FAF6F5]/90 sm:text-base">
              Pick 15 Iconic Self-Help ebooks, 14 Deep Psychology ebooks, 4
              Timeless Classics, or the 29-ebook archive in bilingual English &amp;
              Hindi PDF + EPUB editions.
            </p>

            <div className="flex flex-wrap gap-3 pt-1 text-xs font-medium text-[#FDE2B8]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE2B8]/25 bg-black/25 px-3 py-1">
                <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                English &amp; Hindi Ebooks
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE2B8]/25 bg-black/25 px-3 py-1">
                <MailCheck aria-hidden="true" className="h-3.5 w-3.5" />
                Instant Ebook Email Delivery
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE2B8]/25 bg-black/25 px-3 py-1">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
                DRM-Free PDF &amp; EPUB
              </span>
            </div>
          </div>
        </Container>
      </section>

      <SectionWrapper surface="canvas" spacing="compact">
        <Container className="space-y-6">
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
    </>
  );
}
