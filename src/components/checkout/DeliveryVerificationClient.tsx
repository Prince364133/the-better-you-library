"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ExternalLink, Lock, MailCheck } from "lucide-react";
import { getBundleBySlug } from "@/data/packages";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";

interface DeliveryResponse {
  verified: boolean;
  deliveryUrl?: string;
  approvedCount?: number;
  approvedTitles?: string[];
  error?: string;
}

export function DeliveryVerificationClient() {
  const searchParams = useSearchParams();
  const sessionId = (searchParams.get("session_id") ?? "").trim();
  const bundleSlug = (searchParams.get("bundle") ?? "").trim();
  const rawLang = (searchParams.get("lang") ?? "").trim();

  const chosenBundle = bundleSlug ? getBundleBySlug(bundleSlug) : undefined;
  const chosenLanguage = rawLang === "Hindi" ? "Hindi" : "English";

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
            "No checkout session identifier was provided in this link. Digital delivery links only unlock after a verified 180 Pay purchase.",
        },
  });

  useEffect(() => {
    if (!sessionId) return;

    let cancelled = false;
    fetch(`/api/delivery?session_id=${encodeURIComponent(sessionId)}`, {
      cache: "no-store",
    })
      .then(async (res) => (await res.json()) as DeliveryResponse)
      .then((json) => {
        if (!cancelled) {
          setState({ loading: false, data: json });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setState({
            loading: false,
            data: {
              verified: false,
              error: "Unable to verify order status right now.",
            },
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  if (state.loading) {
    return (
      <Card>
        <CardBody>
          <p className="text-sm text-[var(--color-ink-secondary)]">
            Verifying payment status and dual-jurisdiction bundle eligibility…
          </p>
        </CardBody>
      </Card>
    );
  }

  if (state.data?.verified && state.data.deliveryUrl) {
    return (
      <Card tone="subtle">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[var(--color-status-success-fg)]">
              <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
              <span className="text-sm font-semibold">
                Thank You • Payment Verified
              </span>
            </div>
            <Badge tone="brand">{chosenLanguage} Edition</Badge>
          </div>
          <h2 className="pt-2 font-serif text-2xl font-semibold">
            {chosenBundle
              ? `${chosenBundle.name} (${chosenBundle.bookCount} Books)`
              : `Your Cleared Digital Library (${state.data.approvedCount} Titles)`}
          </h2>
        </CardHeader>
        <CardBody>
          <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            Your payment settled via 180 Pay and automated email delivery for the{" "}
            <strong>{chosenLanguage} edition</strong> has been queued to your
            order inbox. You can also access your verified folder immediately below:
          </p>
          <a
            href={state.data.deliveryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-6 py-3 text-base font-medium text-[var(--color-ink-inverse)] hover:bg-[var(--color-brand-primary-hover)]"
          >
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
            <span>Open Verified Google Drive Library Folder</span>
          </a>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      {chosenBundle ? (
        <Card tone="subtle">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge tone="gold" icon={<MailCheck className="h-3.5 w-3.5" />}>
                Selected Order Context
              </Badge>
              <Badge tone="brand">{chosenLanguage} Edition</Badge>
            </div>
            <h2 className="pt-2 font-serif text-xl font-semibold">
              {chosenBundle.name} — ₹{chosenBundle.priceInr.toLocaleString("en-IN")}
            </h2>
          </CardHeader>
          <CardBody>
            <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              Once live payment clears via 180 Pay, automated webhook email
              delivery for all {chosenBundle.bookCount} titles in{" "}
              <strong>{chosenLanguage}</strong> executes directly alongside the
              folder link below.
            </p>
          </CardBody>
        </Card>
      ) : null}

      <Alert tone="warning" title="Delivery Access Locked">
        <div className="flex items-start gap-2">
          <Lock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            {state.data?.error ??
              "Digital fulfillment stays locked until dual-jurisdiction rights approval and verified checkout payment complete."}
          </p>
        </div>
      </Alert>

      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/bundle">Browse 3 Bundles (₹499 – ₹1,499)</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Contact Support Desk
        </ButtonLink>
      </div>
    </div>
  );
}
