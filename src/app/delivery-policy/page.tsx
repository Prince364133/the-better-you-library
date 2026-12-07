import type { Metadata } from "next";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Delivery Policy (Draft)",
  description:
    "Pre-launch draft Digital Delivery Policy detailing server-verified 180 Pay checkout fulfillment, Drive access gating, and device setup support.",
  path: "/delivery-policy",
});

export default function DeliveryPolicyPage() {
  return (
    <LegalDocumentShell
      title="Digital Delivery Policy (Draft)"
      breadcrumbLabel="Digital Delivery Policy (Draft)"
      path="/delivery-policy"
      lastUpdatedLabel="2026-12-07"
      summary="Pre-launch draft explaining how verified digital downloads are delivered after payment confirmation."
      missingOwnerInputs={[
        "[MISSING_OWNER_INPUT: Confirmed Google Drive delivery link retention rule (permanent access vs rotating download window)]",
        "[MISSING_OWNER_INPUT: Final customer support SLA (target response hours)]",
      ]}
      sections={[
        {
          id: "fulfillment-flow",
          heading: "1. Server-Verified Fulfillment Only",
          paragraphs: [
            "Download destinations are never exposed in public page HTML. Once live checkout launches, completed transactions via 180 Pay are verified server-side via session status and webhook verification before revealing access on /checkout/success.",
          ],
        },
        {
          id: "formats-delivered",
          heading: "2. Organized Formats & Transfer Instructions",
          paragraphs: [
            "Confirmed orders deliver access to cleanly structured folders containing cleared EPUB and PDF editions alongside original companion sheets and Send-to-Kindle / Apple Books / Kobo instructions.",
          ],
        },
        {
          id: "delivery-troubleshooting",
          heading: "3. Missing Link or Download Issues",
          paragraphs: [
            "If an order confirmation completes without opening the delivery folder, buyers will be able to use our verified support flow via /contact once the owner support email is finalized.",
          ],
        },
      ]}
    />
  );
}

