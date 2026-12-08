"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ExternalLink, Lock, ShieldAlert } from "lucide-react";
import { completeLibraryOffer } from "@/data/packages";
import { trackMetaEvent, trackPurchaseOnce } from "@/lib/meta-pixel";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { BuyAllCheckoutButton } from "@/components/checkout/DirectCheckoutProvider";

interface DeliveryResponse {
  verified: boolean;
  orderId?: string;
  deliveryUrl?: string;
  approvedCount?: number;
  approvedTitles?: string[];
  error?: string;
}

/**
 * Strict payment-gated Thank You & Ebook Library Download gate:
 * - Unpaid or unverified visitors cannot access Thank You download controls or see any Drive URL.
 * - Valid 180 Pay sessions auto-poll briefly if settling (`402`) and render the Download button ONLY when server verification returns `verified: true`.
 */
export function DeliveryVerificationClient() {
  const searchParams = useSearchParams();
  const sessionId = (searchParams.get("session_id") ?? "").trim();
  const rawLang = (searchParams.get("lang") ?? "").trim();
  const chosenLanguage = rawLang === "Hindi" ? "Hindi" : "English";
  const purchaseTrackedRef = useRef(false);

  const [state, setState] = useState<{
    loading: boolean;
    data: DeliveryResponse | null;
  }>({
    loading: Boolean(sessionId),
    data: sessionId
      ? null
      : {
          verified: false,
          error:
            "Access restricted: only verified buyers who completed the ₹199 180 Pay payment can access the Thank You page and ebook download.",
        },
  });

  useEffect(() => {
    if (!sessionId) return;

    let cancelled = false;
    let pollTimer: number | undefined;
    let attemptCount = 0;
    const maxAttempts = 8;

    async function verifyOnce() {
      try {
        const res = await fetch(
          `/api/delivery?session_id=${encodeURIComponent(sessionId)}`,
          { cache: "no-store" },
        );
        const json = (await res.json()) as DeliveryResponse;
        if (cancelled) return;

        if (res.status === 402 && attemptCount < maxAttempts) {
          attemptCount += 1;
          setState({ loading: true, data: json });
          pollTimer = window.setTimeout(() => void verifyOnce(), 1500);
          return;
        }

        setState({ loading: false, data: json });
      } catch {
        if (!cancelled) {
          setState({
            loading: false,
            data: {
              verified: false,
              error: "Unable to verify payment status right now.",
            },
          });
        }
      }
    }

    void verifyOnce();

    return () => {
      cancelled = true;
      if (pollTimer) {
        window.clearTimeout(pollTimer);
      }
    };
  }, [sessionId]);

  useEffect(() => {
    if (
      state.data?.verified &&
      state.data.deliveryUrl &&
      !purchaseTrackedRef.current
    ) {
      const orderId = (state.data.orderId ?? sessionId).trim();
      if (!orderId) return;
      purchaseTrackedRef.current = true;
      trackPurchaseOnce(orderId, {
        content_name: completeLibraryOffer.name,
        content_ids: [completeLibraryOffer.id],
        content_type: "product",
        value: completeLibraryOffer.priceInr,
        currency: completeLibraryOffer.currency,
        num_items: state.data.approvedCount ?? completeLibraryOffer.bookCount,
        language: chosenLanguage,
      });
    }
  }, [state.data, chosenLanguage, sessionId]);

  if (state.loading) {
    return (
      <Card>
        <CardBody>
          <p className="text-sm text-[var(--color-ink-secondary)]">
            Verifying your ₹{completeLibraryOffer.priceInr} 180 Pay payment before unlocking access…
          </p>
        </CardBody>
      </Card>
    );
  }

  if (state.data?.verified && state.data.deliveryUrl) {
    return (
      <Card tone="subtle" className="border-[var(--color-status-success-border)]">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[var(--color-status-success-fg)]">
              <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
              <span className="text-sm font-bold">
                Thank You • Payment Verified
              </span>
            </div>
            <Badge tone="brand">{chosenLanguage} Edition</Badge>
          </div>
          <h2 className="pt-2 font-serif text-2xl font-semibold text-[var(--color-ink-primary)]">
            Complete 33-Ebook Library Unlocked
          </h2>
        </CardHeader>
        <CardBody>
          <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            Your ₹{completeLibraryOffer.priceInr} payment settled via 180 Pay. Click the download button
            below to open your All-33 Ebook Library Google Drive folder (
            <strong>{chosenLanguage} edition</strong> • PDF &amp; EPUB).
          </p>
          <a
            href={state.data.deliveryUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackMetaEvent("ViewContent", {
                content_name: "Google Drive Ebook Library Download",
                content_category: chosenLanguage,
              })
            }
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-6 py-3 text-base font-semibold text-[var(--color-ink-inverse)] shadow-[var(--shadow-card)] transition-colors hover:bg-[var(--color-brand-primary-hover)] sm:w-auto"
          >
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
            <span>Download All 33 Ebooks (Open Google Drive)</span>
          </a>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <Alert tone="warning" title="Delivery Access Locked">
        <div className="flex items-start gap-2">
          <Lock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-1">
            <p className="font-semibold text-[var(--color-ink-primary)]">
              Paid 180 Pay verification required to view Thank You &amp; Download link.
            </p>
            <p>
              {state.data?.error ??
                "Access is strictly restricted to buyers with a settled ₹199 payment and cleared edition delivery."}
            </p>
          </div>
        </div>
      </Alert>

      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-5 shadow-[var(--shadow-card)]">
        <div className="flex items-start gap-3">
          <ShieldAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-primary)]" />
          <div className="space-y-2">
            <h2 className="font-serif text-lg font-semibold text-[var(--color-ink-primary)]">
              Want to unlock all 33 ebooks right now?
            </h2>
            <p className="text-sm text-[var(--color-ink-secondary)]">
              Complete your ₹{completeLibraryOffer.priceInr} checkout via 180 Pay (English &amp; Hindi
              editions) to unlock instant access to the Thank You &amp; Drive
              download screen.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <BuyAllCheckoutButton preferredLanguage={chosenLanguage}>
                Buy All 33 Ebooks — ₹{completeLibraryOffer.priceInr}
              </BuyAllCheckoutButton>
              <ButtonLink href="/library" variant="secondary">
                Browse All 33 Ebooks
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
