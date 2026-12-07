import type { Metadata } from "next";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund & Cancellation Policy (Draft)",
  description:
    "Pre-launch draft Refund Policy for digital ebook bundles covering corrupted files, duplicate charges, and pending buyer refund window.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <LegalDocumentShell
      title="Refund & Cancellation Policy (Draft)"
      breadcrumbLabel="Refund Policy (Draft)"
      path="/refund-policy"
      lastUpdatedLabel="2026-12-07"
      summary="Transparent pre-launch draft covering instant digital download eligibility, technical file replacement support, and processor refund alignment."
      missingOwnerInputs={[
        "[MISSING_OWNER_INPUT: Final buyer satisfaction refund window (for example, 7-day vs 14-day window vs non-refundable after download unlock aligned with 180 Pay rules)]",
      ]}
      sections={[
        {
          id: "digital-nature",
          heading: "1. Instant Digital Products & Pre-Launch Status",
          paragraphs: [
            "No live digital orders are accepted while checkout remains disabled during pre-launch review.",
            "Once live sales begin, digital ebook packs and workbooks are delivered electronically rather than shipped physically.",
          ],
        },
        {
          id: "technical-and-duplicate",
          heading: "2. Always-Covered Scenarios",
          paragraphs: [
            "Accidental duplicate charges, failed delivery link access after confirmed payment, or unreadable/corrupted EPUB or PDF files will always be resolved via clean file replacement or full refund once verified.",
          ],
        },
        {
          id: "window-pending",
          heading: "3. General Refund Window (Pending Owner Sign-Off)",
          paragraphs: [
            "The final voluntary refund window for completed digital downloads is marked pending final owner policy selection and payment processor alignment prior to live checkout activation.",
          ],
        },
      ]}
    />
  );
}

