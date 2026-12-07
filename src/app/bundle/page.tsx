import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Globe } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  offerTiers,
  supportedReadingDevices,
} from "@/data/packages";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { Card } from "@/components/ui/Card";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Bundles, Formats & INR Packages",
  description:
    "Explore our 3 curated digital book bundles (₹499 for 15 Top Self-Help, ₹999 for 14 Hidden Shelf, ₹1,499 for All 29) in English & Hindi PDF + EPUB.",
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

      <Container className="space-y-12">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="max-w-[66ch] space-y-4">
          <Badge tone="gold">3 Curated Editions • English &amp; Hindi</Badge>
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            Choose Your Library Bundle (15, 14, or All 29 Books)
          </h1>
          <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
            Pick between our flagship Top Self-Help shelf, our deeper Hidden
            Shelf psychology collection, or the combined 29-book archive. Click
            any bundle card to inspect all included books, page details, and
            select English or Hindi.
          </p>
        </header>

        {/* Three Clickable Bundle Cards */}
        <section aria-labelledby="bundles-grid-heading" className="space-y-6">
          <h2
            id="bundles-grid-heading"
            className="font-serif text-2xl font-semibold text-[var(--color-ink-primary)]"
          >
            Available Bundle Packages
          </h2>

          <div className="grid gap-6 lg:grid-cols-3">
            {offerTiers.map((bundle) => (
              <Card
                key={bundle.id}
                interactive
                tone={bundle.recommended ? "subtle" : "default"}
                className="flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <Link
                    href={`/bundle/${bundle.slug}`}
                    className="block overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]"
                  >
                    <Image
                      src={bundle.imageSrc}
                      alt={bundle.imageAlt}
                      width={1200}
                      height={900}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      <Badge tone={bundle.recommended ? "brand" : "neutral"}>
                        {bundle.bookCount} Books
                      </Badge>
                      <Badge tone="gold" icon={<Globe className="h-3 w-3" />}>
                        English &amp; Hindi
                      </Badge>
                    </div>
                    <span className="font-serif text-2xl font-bold tabular-nums text-[var(--color-brand-primary)]">
                      ₹{bundle.priceInr.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-semibold leading-snug text-[var(--color-ink-primary)]">
                      <Link
                        href={`/bundle/${bundle.slug}`}
                        className="hover:text-[var(--color-brand-primary)] hover:underline underline-offset-4"
                      >
                        {bundle.name}
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                      {bundle.tagline}
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-xs text-[var(--color-ink-primary)] sm:text-sm">
                    {bundle.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-primary)]"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-4">
                  <Link
                    href={`/bundle/${bundle.slug}`}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-inverse)] transition-[background-color] duration-150 hover:bg-[var(--color-brand-primary-hover)]"
                  >
                    <span>
                      Inspect {bundle.bookCount} Books &amp; Buy (₹
                      {bundle.priceInr.toLocaleString("en-IN")})
                    </span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Supported Devices & Delivery Flow */}
        <div className="space-y-6">
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink-primary)]">
            File Formats &amp; Supported E-Readers
          </h2>
            <div
              tabIndex={0}
              role="region"
              aria-label="Supported e-readers and file formats comparison table"
              className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] shadow-[var(--shadow-card)]"
            >
              <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]">
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Device / Ecosystem
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Format
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Reading Setup
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-subtle)]">
                  {supportedReadingDevices.map((device) => (
                    <tr key={device.name}>
                      <th scope="row" className="px-4 py-3 font-semibold">
                        {device.name}
                      </th>
                      <td className="px-4 py-3 font-mono text-xs text-[var(--color-brand-primary)]">
                        {device.format}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-ink-secondary)]">
                        {device.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Alert tone="info" title="Automated Payment & Delivery Flow">
              Orders collect your Name, Phone Number, Email, and English/Hindi
              edition choice before processing via {siteConfig.paymentProviderName}.
              Completed payments redirect straight to our{" "}
              <Link
                href="/checkout/success"
                className="font-semibold underline underline-offset-4"
              >
                Thank You &amp; Delivery Page
              </Link>{" "}
              and trigger automated email delivery once active files clear review.
            </Alert>
        </div>
      </Container>
    </SectionWrapper>
  );
}
