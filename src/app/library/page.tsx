import type { Metadata } from "next";
import Link from "next/link";
import { getCollectionCounts, libraryCatalog } from "@/data/books";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { LibraryExplorer } from "@/components/library/LibraryExplorer";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Browse the Library — The Iconic 15 & The Hidden Shelf",
  description:
    "Explore all 29 shortlist titles and verified public-domain classics across 6 growth themes with transparent edition and rights-review status.",
  path: "/library",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Library Catalog" },
] as const;

function readFirstParam(
  value: string | string[] | undefined,
): string | null {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.length > 0) return value[0];
  return null;
}

export default async function LibraryPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const counts = getCollectionCounts(libraryCatalog);
  const resolvedParams = searchParams ? await searchParams : {};

  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />
      <JsonLd
        data={buildCollectionPageSchema(
          libraryCatalog.length,
          "Curated shortlist and verified public-domain candidate titles across six personal-growth pillars.",
        )}
      />

      <Container className="space-y-8">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="max-w-[66ch] space-y-4">
          <Badge tone="brand">Catalog &amp; Rights Ledger</Badge>
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            Browse the {counts.totalShortlist}-Title Shortlist &amp; Public-Domain Pool
          </h1>
          <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
            Filter across <strong>Collection 01 (The Iconic 15)</strong>,{" "}
            <strong>Collection 02 (The Hidden Shelf)</strong>, and{" "}
            <strong>{libraryCatalog.length - counts.totalShortlist} public-domain candidates</strong>. Every card
            discloses current US + Indian copyright verification status before any
            file becomes downloadable.
          </p>
          <p className="text-xs text-[var(--color-ink-secondary)]">
            See also:{" "}
            <Link href="/bundle" className="font-semibold text-[var(--color-brand-primary)] underline underline-offset-4">
              Formats &amp; Offer Details
            </Link>{" "}
            •{" "}
            <Link href="/copyright" className="font-semibold text-[var(--color-brand-primary)] underline underline-offset-4">
              Copyright &amp; Licensing Ledger Policy
            </Link>{" "}
            •{" "}
            <Link href="/contact" className="font-semibold text-[var(--color-brand-primary)] underline underline-offset-4">
              Indie Author Licensing Inquiries
            </Link>
          </p>
        </header>

        <LibraryExplorer
          initialCollectionParam={readFirstParam(resolvedParams.collection)}
          initialCategoryParam={readFirstParam(resolvedParams.category)}
          initialRightsParam={readFirstParam(resolvedParams.rights)}
          initialQueryParam={readFirstParam(resolvedParams.q)}
        />
      </Container>
    </SectionWrapper>
  );
}

