import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { DeliveryVerificationClient } from "@/components/checkout/DeliveryVerificationClient";
import { Badge } from "@/components/ui/Badge";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Order Delivery Verification",
  description:
    "Post-purchase verification and secure access page for confirmed digital library orders.",
  path: "/checkout/success",
  noIndex: true,
});

export default function CheckoutSuccessPage() {
  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <Container variant="reading" className="space-y-8">
        <header className="space-y-4 border-b border-[var(--color-border-subtle)] pb-6">
          <Badge tone="brand">Thank You &amp; Delivery Status</Badge>
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            Order Confirmation &amp; Digital Delivery
          </h1>
          <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
            Fulfillment links unlock only after server-verified 180 Pay settlement
            and active rights clearance verification.
          </p>
        </header>

        <Suspense
          fallback={
            <p className="text-sm text-[var(--color-ink-secondary)]">
              Checking order verification status…
            </p>
          }
        >
          <DeliveryVerificationClient />
        </Suspense>
      </Container>
    </SectionWrapper>
  );
}
