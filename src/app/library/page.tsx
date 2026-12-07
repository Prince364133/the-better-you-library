import type { Metadata } from "next";
import { libraryCatalog } from "@/data/books";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { LibraryExplorer } from "@/components/library/LibraryExplorer";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Browse the Library — The Iconic 15 & The Hidden Shelf",
  description:
    "Explore all curated self-help and deep psychology ebooks in English and Hindi.",
  path: "/library",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Library Catalog" },
] as const;

export default function LibraryPage() {
  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />
      <JsonLd
        data={buildCollectionPageSchema(
          libraryCatalog.length,
          "Curated personal-growth library featuring The Iconic 15 and The Hidden Shelf.",
        )}
      />

      <Container className="space-y-8">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="max-w-[66ch]">
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            Explore Our Ebook Library
          </h1>
        </header>

        <LibraryExplorer />
      </Container>
    </SectionWrapper>
  );
}
