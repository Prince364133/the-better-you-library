import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { DeliveryVerificationClient } from "@/components/checkout/DeliveryVerificationClient";
import { Badge } from "@/components/ui/Badge";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Order Verification & Digital Library Access",
  description:
    "Payment-verified Thank You and Google Drive access page exclusively unlocked for confirmed 180 Pay buyers.",
  path: "/checkout/success",
  noIndex: true,
});

export default function CheckoutSuccessPage() {
  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <Container variant="reading" className="space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border-subtle)] pb-5">
          <Badge tone="brand">Payment Verification</Badge>
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            Order Confirmation &amp; Ebook Access
          </h1>
          <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
            Access to the Thank You screen and the All-33 Ebook Library download
            is strictly restricted to verified ₹199 180 Pay buyers.
          </p>
        </header>

        <Suspense
          fallback={
            <p className="text-sm text-[var(--color-ink-secondary)]">
              Checking 180 Pay verification status…
            </p>
          }
        >
          <DeliveryVerificationClient />
        </Suspense>
      </Container>
    </SectionWrapper>
  );
}
