import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { libraryCatalog } from "@/data/books";
import { getBooksForBundle, getBundleBySlug, offerTiers } from "@/data/packages";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { BundleDetailClient } from "@/components/bundle/BundleDetailClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildConditionalProductOfferSchema,
  buildPageMetadata,
} from "@/lib/seo";

interface BundleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return offerTiers.map((tier) => ({ slug: tier.slug }));
}

export async function generateMetadata({
  params,
}: BundleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const bundle = getBundleBySlug(slug);

  if (!bundle) {
    return buildPageMetadata({
      title: "Bundle Not Found",
      description: "The requested bundle package could not be found.",
      path: `/bundle/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${bundle.name} — ₹${bundle.priceInr.toLocaleString("en-IN")}`,
    description: bundle.tagline,
    path: `/bundle/${bundle.slug}`,
  });
}

export default async function BundleDetailPage({
  params,
}: BundleDetailPageProps) {
  const { slug } = await params;
  const bundle = getBundleBySlug(slug);

  if (!bundle) {
    notFound();
  }

  const books = getBooksForBundle(bundle, libraryCatalog);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Bundle", href: "/bundle" },
    { label: bundle.name },
  ] as const;

  const hasPaymentCredentials = Boolean(
    process.env.ONE_EIGHTY_PAY_API_KEY?.trim() &&
      process.env.ONE_EIGHTY_PAY_WEBHOOK_SECRET?.trim(),
  );
  const hasDeliveryUrl = Boolean(
    process.env.APPROVED_LIBRARY_DELIVERY_URL?.trim(),
  );

  const productSchema = buildConditionalProductOfferSchema(books, bundle, {
    checkoutFlagEnabled: siteConfig.checkoutEnvFlagEnabled,
    hasPaymentCredentials,
    hasDeliveryUrl,
  });

  return (
    <SectionWrapper surface="canvas" spacing="compact">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />
      {productSchema ? <JsonLd data={productSchema} /> : null}

      <Container className="space-y-4">
        <Breadcrumbs items={breadcrumbItems} className="mb-1" />

        <BundleDetailClient bundle={bundle} books={books} />
      </Container>
    </SectionWrapper>
  );
}
