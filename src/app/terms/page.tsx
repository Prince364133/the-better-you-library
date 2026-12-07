import type { Metadata } from "next";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service (Draft)",
  description:
    "Pre-launch draft Terms of Service for The Better You Library detailing personal digital license scope and pending owner legal disclosures.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalDocumentShell
      title="Terms of Service (Draft)"
      breadcrumbLabel="Terms of Service (Draft)"
      path="/terms"
      lastUpdatedLabel="2026-12-07"
      summary="Pre-launch draft outlining permitted personal reading use, digital bundle access boundaries, and governing law placeholders."
      missingOwnerInputs={[
        "[MISSING_OWNER_INPUT: Confirmed domain URL and GST/business registration number if applicable]",
        "[MISSING_OWNER_INPUT: Governing jurisdiction clause confirmation prior to US commercial launch]",
      ]}
      sections={[
        {
          id: "scope",
          heading: "1. Storefront Scope & Pre-Launch Notice",
          paragraphs: [
            "The Better You Library operates as an online storefront showcasing a curated personal-growth reading collection in EPUB and PDF formats alongside original reading guides and workbooks.",
            "Until full copyright clearances and payment verification are completed, this website operates as a pre-launch preview with checkout disabled.",
          ],
        },
        {
          id: "personal-license",
          heading: "2. Personal Reading License (Once Purchased)",
          paragraphs: [
            "Completed digital purchases grant an individual, non-transferable, personal reading license for your own e-readers, phones, tablets, and desktop computers.",
            "Reselling, redistributing, uploading files to public file-sharing mirrors, or repackaging cleared ebooks or original brand workbooks as competing commercial bundles is strictly prohibited.",
          ],
        },
        {
          id: "payment-processing",
          heading: "3. Payment Processing & Pricing",
          paragraphs: [
            "Bundle packages (₹499 for 15 Books, ₹999 for 14 Books, and ₹1,499 for all 29 Books in English & Hindi) remain pre-launch provisional offers until final clearance. Once live, payments process via our integrated payment provider (180 Pay).",
          ],
        },
      ]}
    />
  );
}

