import type { Metadata } from "next";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";
import { Alert } from "@/components/ui/Alert";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Copyright, Rights Ledger & Takedown Notice (Draft)",
  description:
    "Pre-launch copyright policy documenting dual-jurisdiction US + India clearance enforcement, indie author licensing, and DMCA takedown channel.",
  path: "/copyright",
});

export default function CopyrightPage() {
  return (
    <LegalDocumentShell
      title="Copyright, Rights Ledger & Takedown Notice (Draft)"
      breadcrumbLabel="Copyright & Takedown (Draft)"
      path="/copyright"
      lastUpdatedLabel="2026-12-07"
      summary="Clear compliance statement describing how every title in The Better You Library is gated by dual-jurisdiction clearance rules and how rights holders may request prompt removal."
      missingOwnerInputs={[
        "[MISSING_OWNER_INPUT: Designated DMCA & Copyright Agent name, mailing address, and monitored email address]",
      ]}
      extraNotice={
        <Alert tone="info" title="Active Technical Rights Guard">
          Even inside code builds, non-approved catalog records (`status !==
          &quot;approved&quot;` or `bundleAllowed !== true`) are structurally
          excluded from purchasable download packages by{" "}
          <code>src/lib/rights-guard.ts</code>.
        </Alert>
      }
      sections={[
        {
          id: "dual-jurisdiction",
          heading: "1. Dual-Jurisdiction Screening (US + India)",
          paragraphs: [
            "Because The Better You Library operates from India while serving readers in the United States, any downloadable classic must qualify cleanly under US pre-1931 / unrenewed copyright rules AND Indian Copyright Act (Section 22, life + 60 years) boundaries—or carry explicit written commercial distribution rights.",
            "For example, older classics such as How to Win Friends and Influence People and Think and Grow Rich have diverging US and Indian public-domain dates (2032 in the opposing territory) and therefore remain strictly blocked from live downloads.",
          ],
        },
        {
          id: "original-materials",
          heading: "2. Covers, Summaries & Original Companion Material",
          paragraphs: [
            "We never display scraped third-party publisher covers or reproduce copyrighted book excerpts. Card visuals are bespoke typographic specimens generated in code, and editorial notes or study sheets are written originally.",
          ],
        },
        {
          id: "takedown-procedure",
          heading: "3. Takedown & Author Correction Requests",
          paragraphs: [
            "Rights holders, estates, publishers, or authors who identify any metadata error or believe any content infringes an active right may submit a notice via /contact (or the designated DMCA agent inbox once published). Any disputed item is paused immediately pending verification.",
          ],
        },
      ]}
    />
  );
}

