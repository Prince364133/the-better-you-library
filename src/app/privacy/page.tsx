import type { Metadata } from "next";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy (Draft)",
  description:
    "Pre-launch draft Privacy Policy explaining contact submission handling, 180 Pay payment data boundaries, and minimal browser storage.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalDocumentShell
      title="Privacy Policy (Draft)"
      breadcrumbLabel="Privacy Policy (Draft)"
      path="/privacy"
      lastUpdatedLabel="2026-12-07"
      summary="Pre-launch draft documenting what contact and checkout data is collected, how lead intake is handled, and how privacy requests work."
      missingOwnerInputs={[
        "[MISSING_OWNER_INPUT: Data protection contact email & analytics tool confirmation (none enabled in MVP build)]",
        "[MISSING_OWNER_INPUT: Exact retention window for 180 Traffic Director form submissions]",
      ]}
      sections={[
        {
          id: "data-collected",
          heading: "1. Minimal Information Collection",
          paragraphs: [
            "Browsing our catalog pages (/library, /bundle, /about, /faq) does not require an account or third-party ad tracking scripts in this build.",
            "When you submit a contact or launch-update inquiry, we collect only the name, email address, optional phone number, inquiry category, and message you enter.",
          ],
        },
        {
          id: "third-party-processors",
          heading: "2. Form Intake & Payment Processors",
          paragraphs: [
            "Contact and launch-update submissions are relayed server-side to our lead intake system (180 Traffic Director) and, when triggered via Gmail Compose, open directly in your own authenticated Gmail client.",
            "When live checkout opens, payment card details are handled directly by 180 Pay rather than stored on our storefront servers.",
          ],
        },
        {
          id: "your-rights",
          heading: "3. Deletion & Opt-Out Requests",
          paragraphs: [
            "You may request correction or deletion of inquiry records by writing to our confirmed customer support email once published on this page and /contact.",
          ],
        },
      ]}
    />
  );
}

