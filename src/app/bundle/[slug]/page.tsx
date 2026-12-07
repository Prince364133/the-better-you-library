import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BookOpen, Globe, Layers } from "lucide-react";
import { siteConfig } from "@/config/site";
import { libraryCatalog } from "@/data/books";
import { getBooksForBundle, getBundleBySlug, offerTiers } from "@/data/packages";
import { canActivateLiveCheckout } from "@/lib/rights-guard";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { BundleBooksRoster } from "@/components/bundle/BundleBooksRoster";
import { BundleCheckoutIntake } from "@/components/checkout/BundleCheckoutIntake";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildConditionalProductOfferSchema,
  buildPageMetadata,
} from "@/lib/seo";
import type { BookLanguage } from "@/types/library";

export function generateStaticParams() {
  return offerTiers.map((tier) => ({ slug: tier.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bundle = getBundleBySlug(slug);
  if (!bundle) {
    return buildPageMetadata({
      title: "Bundle Not Found",
      description: "Requested digital bundle could not be located.",
      path: `/bundle/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${bundle.name} (₹${bundle.priceInr})`,
    description: `${bundle.tagline} Inspect all ${bundle.bookCount} included books, language editions (English & Hindi), and page specs.`,
    path: `/bundle/${bundle.slug}`,
  });
}

export default async function BundleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const bundle = getBundleBySlug(slug);
  if (!bundle) {
    notFound();
  }

  const resolvedQuery = searchParams ? await searchParams : {};
  const rawLang =
    typeof resolvedQuery.lang === "string" ? resolvedQuery.lang : "English";
  const initialLanguage: BookLanguage =
    rawLang === "Hindi" ? "Hindi" : "English";

  const includedBooks = getBooksForBundle(bundle, libraryCatalog);
  const liveCheckoutEnabled = canActivateLiveCheckout(libraryCatalog, {
    checkoutFlagEnabled: siteConfig.checkoutEnvFlagEnabled,
    hasPaymentCredentials: false,
    hasDeliveryUrl: false,
  });

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Bundles", href: "/bundle" },
    { label: bundle.shortLabel },
  ] as const;

  const conditionalOfferSchema = buildConditionalProductOfferSchema(
    libraryCatalog,
    bundle,
    {
      checkoutFlagEnabled: siteConfig.checkoutEnvFlagEnabled,
      hasPaymentCredentials: false,
      hasDeliveryUrl: false,
    },
  );

  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />
      {conditionalOfferSchema ? <JsonLd data={conditionalOfferSchema} /> : null}

      <Container className="space-y-10">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Bundle Hero */}
        <div className="grid items-center gap-8 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-6 shadow-[var(--shadow-card)] lg:grid-cols-12 lg:p-8">
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]">
              <Image
                src={bundle.imageSrc}
                alt={bundle.imageAlt}
                width={1200}
                height={900}
                priority
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand">
                {includedBooks.length} Books Included
              </Badge>
              <Badge tone="gold" icon={<Globe className="h-3.5 w-3.5" />}>
                English &amp; Hindi Editions
              </Badge>
            </div>

            <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
              {bundle.name}
            </h1>

            <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
              {bundle.tagline}
            </p>

            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-ink-primary)]">
                  <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-brand-primary)]" />
                  <span>Book Count</span>
                </p>
                <p className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--color-brand-primary)]">
                  {includedBooks.length} Books
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-ink-primary)]">
                  <Globe aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-brand-primary)]" />
                  <span>Languages</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--color-ink-primary)]">
                  English &amp; Hindi
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-ink-primary)]">
                  <Layers aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-brand-primary)]" />
                  <span>Pages &amp; Format</span>
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--color-ink-secondary)]">
                  PDF + EPUB (page total finalized per file)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Exact Books Roster (Left) + Checkout Intake Panel (Right) */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink-primary)]">
                Exact {includedBooks.length} Books Inside This Bundle
              </h2>
              <p className="text-sm text-[var(--color-ink-secondary)]">
                Click <strong>View Details &amp; Select Language</strong> on any
                book card below to inspect page specs, key takeaways, and switch
                between English &amp; Hindi.
              </p>
            </div>

            <BundleBooksRoster books={includedBooks} />
          </div>

          <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <BundleCheckoutIntake
              bundle={bundle}
              initialLanguage={initialLanguage}
              liveCheckoutEnabled={liveCheckoutEnabled}
            />
          </aside>
        </div>
      </Container>
    </SectionWrapper>
  );
}
