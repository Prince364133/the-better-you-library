"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Globe, Lock, MailCheck, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  validateCheckoutIntake,
  type CheckoutIntakeErrorMap,
  type CheckoutIntakeValues,
} from "@/lib/validation";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Input } from "@/components/ui/FormControls";
import type { BookLanguage, OfferTier } from "@/types/library";

const ONE_EIGHTY_SDK_URL = "https://pay.vaishora.com/sdk/v1/180-core-sdk.min.js";

interface OneEightyCheckoutOptions {
  sessionId?: string;
  clientId?: string;
  amount: number;
  currency: string;
  title: string;
  description?: string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  returnUrl?: string;
  metadata?: Record<string, string | number | boolean>;
  uxMode?: "bottom_sheet" | "redirect";
  environment?: "production" | "development";
  onSuccess?: (res?: { transactionId?: string; sessionId?: string }) => void;
  onCancel?: () => void;
  onError?: (err?: unknown) => void;
}

declare global {
  interface Window {
    OneEighty?: {
      pay?: {
        checkout?: (opts: OneEightyCheckoutOptions) => Promise<unknown> | void;
      };
    };
    OneEightyPay?: {
      checkout?: (opts: OneEightyCheckoutOptions) => Promise<unknown> | void;
      openBottomSheet?: (opts: OneEightyCheckoutOptions) => Promise<unknown> | void;
    };
  }
}

function getOneEightyCheckoutLauncher():
  | ((opts: OneEightyCheckoutOptions) => Promise<unknown> | void)
  | null {
  if (typeof window === "undefined") return null;
  if (typeof window.OneEighty?.pay?.checkout === "function") {
    return window.OneEighty.pay.checkout.bind(window.OneEighty.pay);
  }
  if (typeof window.OneEightyPay?.openBottomSheet === "function") {
    return window.OneEightyPay.openBottomSheet.bind(window.OneEightyPay);
  }
  if (typeof window.OneEightyPay?.checkout === "function") {
    return window.OneEightyPay.checkout.bind(window.OneEightyPay);
  }
  return null;
}

async function ensureOneEightySdkLauncher(): Promise<
  ((opts: OneEightyCheckoutOptions) => Promise<unknown> | void) | null
> {
  if (typeof window === "undefined") return null;

  const existing = getOneEightyCheckoutLauncher();
  if (existing) return existing;

  // Avoid stalling Vitest jsdom runs where external CDN scripts cannot load.
  if (
    typeof navigator !== "undefined" &&
    navigator.userAgent.toLowerCase().includes("jsdom")
  ) {
    return null;
  }

  return new Promise((resolve) => {
    const start = Date.now();
    const timeoutMs = 4000;

    let scriptEl = document.querySelector<HTMLScriptElement>(
      'script[src*="180-core-sdk"]',
    );
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.src = ONE_EIGHTY_SDK_URL;
      scriptEl.async = true;
      document.head.appendChild(scriptEl);
    }

    const poll = window.setInterval(() => {
      const launcher = getOneEightyCheckoutLauncher();
      if (launcher) {
        window.clearInterval(poll);
        resolve(launcher);
      } else if (Date.now() - start >= timeoutMs) {
        window.clearInterval(poll);
        resolve(null);
      }
    }, 80);

    scriptEl.addEventListener(
      "error",
      () => {
        window.clearInterval(poll);
        resolve(null);
      },
      { once: true },
    );
  });
}

export interface BundleCheckoutIntakeProps {
  bundle: OfferTier;
  initialLanguage?: BookLanguage;
  liveCheckoutEnabled: boolean;
  submitLabel?: string;
  compact?: boolean;
  onBeforeLaunchPayment?: () => void;
}

export function BundleCheckoutIntake({
  bundle,
  initialLanguage = "English",
  liveCheckoutEnabled,
  submitLabel,
  compact = false,
  onBeforeLaunchPayment,
}: BundleCheckoutIntakeProps) {
  const fieldIdPrefix = useId();
  const router = useRouter();
  const [values, setValues] = useState<CheckoutIntakeValues>({
    fullName: "",
    phone: "",
    email: "",
    preferredLanguage: initialLanguage,
  });
  const [errors, setErrors] = useState<CheckoutIntakeErrorMap>({});
  const [formErrorBanner, setFormErrorBanner] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prelaunchSubmission, setPrelaunchSubmission] = useState<{
    name: string;
    email: string;
    phone: string;
    language: BookLanguage;
    crmMessage: string;
    checkoutNotice: string;
  } | null>(null);

  // Pre-warm the official 180 Pay SDK immediately when the checkout form opens
  // so clicking Pay launches the 180 Pay sheet with zero loading delay.
  useEffect(() => {
    void ensureOneEightySdkLauncher();
  }, []);

  function updateField<K extends keyof CheckoutIntakeValues>(
    field: K,
    value: CheckoutIntakeValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormErrorBanner(null);

    const validation = validateCheckoutIntake(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      const count = Object.keys(validation.errors).length;
      setFormErrorBanner(
        `Please fix ${count} highlighted ${count === 1 ? "field" : "fields"} below before continuing.`,
      );
      const order: Array<{ key: keyof CheckoutIntakeValues; id: string }> = [
        { key: "fullName", id: `${fieldIdPrefix}-full-name` },
        { key: "phone", id: `${fieldIdPrefix}-phone` },
        { key: "email", id: `${fieldIdPrefix}-email` },
      ];
      const firstBad = order.find((item) => validation.errors[item.key]);
      if (firstBad) {
        document.getElementById(firstBad.id)?.focus();
      }
      return;
    }

    const { fullName, phone, email, preferredLanguage } = validation.normalized;
    const successReturnUrl = `${window.location.origin}/checkout/success?lang=${encodeURIComponent(preferredLanguage)}`;

    // Fire CRM lead sync non-blocking with keepalive so checkout never waits on CRM latency.
    const leadPromise = fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        fullName,
        phone,
        email,
        subjectReason: "launch-updates",
        message: `Complete library checkout request: ${bundle.name} (${bundle.bookCount} ebooks, ₹${bundle.priceInr}) in ${preferredLanguage} edition.`,
        pageSource: "/library",
      }),
    })
      .then(async (res) => {
        const json = (await res.json().catch(() => ({}))) as {
          message?: string;
        };
        return json.message ?? "Order intent recorded cleanly.";
      })
      .catch(() => "Support desk sync skipped due to network state.");

    // Instant zero-delay launch when SDK is preloaded and live server sessions are disabled.
    const preloadedLauncher = getOneEightyCheckoutLauncher();
    if (!liveCheckoutEnabled && preloadedLauncher) {
      onBeforeLaunchPayment?.();
      const previewTarget = `/checkout/success?lang=${encodeURIComponent(preferredLanguage)}`;
      void preloadedLauncher({
        clientId: siteConfig.oneEightyClientId || undefined,
        amount: bundle.priceInr,
        currency: bundle.currency,
        title: bundle.name,
        description: `Complete 33-Ebook Library (${preferredLanguage} Edition)`,
        customerName: fullName,
        customerPhone: phone,
        customerEmail: email,
        returnUrl: successReturnUrl,
        metadata: {
          tierId: bundle.id,
          bundleSlug: bundle.slug,
          bookCount: bundle.bookCount,
          preferredLanguage,
        },
        uxMode: "bottom_sheet",
        environment: "production",
        onSuccess: (res) => {
          const verifiedSessionId = res?.sessionId ?? "";
          const target = verifiedSessionId
            ? `/checkout/success?lang=${encodeURIComponent(preferredLanguage)}&session_id=${encodeURIComponent(verifiedSessionId)}`
            : previewTarget;
          router.push(target);
        },
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const sessionRes = await fetch("/api/checkout/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tierId: bundle.id,
          customerName: fullName,
          customerPhone: phone,
          customerEmail: email,
          preferredLanguage,
          returnUrl: successReturnUrl,
        }),
      });

      const sessionJson = (await sessionRes.json().catch(() => ({}))) as {
        ok?: boolean;
        sessionId?: string;
        error?: string;
      };

      const launchBottomSheet =
        getOneEightyCheckoutLauncher() ?? (await ensureOneEightySdkLauncher());

      if (sessionRes.ok && sessionJson.sessionId) {
        const relativeSuccessTarget = `/checkout/success?lang=${encodeURIComponent(preferredLanguage)}&session_id=${encodeURIComponent(sessionJson.sessionId)}`;
        if (launchBottomSheet) {
          onBeforeLaunchPayment?.();
          void launchBottomSheet({
            sessionId: sessionJson.sessionId,
            clientId: siteConfig.oneEightyClientId || undefined,
            amount: bundle.priceInr,
            currency: bundle.currency,
            title: bundle.name,
            description: `${bundle.bookCount} Digital Books (${preferredLanguage} Edition)`,
            customerName: fullName,
            customerPhone: phone,
            customerEmail: email,
            returnUrl: successReturnUrl,
            metadata: {
              tierId: bundle.id,
              bundleSlug: bundle.slug,
              bookCount: bundle.bookCount,
              preferredLanguage,
            },
            uxMode: "bottom_sheet",
            onSuccess: (res) => {
              const verifiedSessionId =
                res?.sessionId ?? sessionJson.sessionId ?? "";
              const target = verifiedSessionId
                ? `/checkout/success?lang=${encodeURIComponent(preferredLanguage)}&session_id=${encodeURIComponent(verifiedSessionId)}`
                : relativeSuccessTarget;
              router.push(target);
            },
          });
        } else {
          router.push(relativeSuccessTarget);
        }
        return;
      }

      if (launchBottomSheet) {
        onBeforeLaunchPayment?.();
        const previewTarget = `/checkout/success?lang=${encodeURIComponent(preferredLanguage)}`;
        void launchBottomSheet({
          clientId: siteConfig.oneEightyClientId || undefined,
          amount: bundle.priceInr,
          currency: bundle.currency,
          title: bundle.name,
          description: `Complete 33-Ebook Library (${preferredLanguage} Edition)`,
          customerName: fullName,
          customerPhone: phone,
          customerEmail: email,
          returnUrl: successReturnUrl,
          metadata: {
            tierId: bundle.id,
            bundleSlug: bundle.slug,
            bookCount: bundle.bookCount,
            preferredLanguage,
          },
          uxMode: "bottom_sheet",
          environment: "production",
          onSuccess: (res) => {
            const verifiedSessionId = res?.sessionId ?? "";
            const target = verifiedSessionId
              ? `/checkout/success?lang=${encodeURIComponent(preferredLanguage)}&session_id=${encodeURIComponent(verifiedSessionId)}`
              : previewTarget;
            router.push(target);
          },
        });
        return;
      }

      const crmMessage = await leadPromise;
      setPrelaunchSubmission({
        name: fullName,
        email,
        phone,
        language: preferredLanguage,
        crmMessage,
        checkoutNotice:
          sessionJson.error ??
          "Payment remains in sandbox preview until catalog clearance & delivery destination lock.",
      });
    } catch {
      setFormErrorBanner("Unable to reach the payment verification endpoint.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const formContent = (
    <div className={compact ? "w-full space-y-3" : undefined}>
      <form
        noValidate
        onSubmit={handleSubmit}
        className={compact ? "w-full space-y-3.5" : "space-y-4"}
      >
        {formErrorBanner ? (
          <Alert tone="error" title="Please review your details" role="alert">
            {formErrorBanner}
          </Alert>
        ) : null}

        <Input
          id={`${fieldIdPrefix}-full-name`}
          name="fullName"
          label="Full Name"
          placeholder="Your full name"
          autoComplete="name"
          required
          value={values.fullName}
          error={errors.fullName}
          onChange={(e) => updateField("fullName", e.target.value)}
        />

        <Input
          id={`${fieldIdPrefix}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          label="Phone Number"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          required
          value={values.phone}
          error={errors.phone}
          onChange={(e) => updateField("phone", e.target.value)}
        />

        <Input
          id={`${fieldIdPrefix}-email`}
          name="email"
          type="email"
          inputMode="email"
          label="Email Address"
          placeholder="you@example.com"
          autoComplete="email"
          required
          value={values.email}
          error={errors.email}
          onChange={(e) => updateField("email", e.target.value)}
        />

        <div
          role="group"
          aria-label="Choose bundle edition language"
          className="grid grid-cols-2 gap-2 pt-0.5"
        >
          {(["English", "Hindi"] as const).map((lang) => {
            const isSelected = values.preferredLanguage === lang;
            return (
              <button
                key={lang}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateField("preferredLanguage", lang)}
                className={
                  isSelected
                    ? "inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--color-ink-inverse)] sm:text-sm"
                    : "inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-control)]/60 bg-[var(--color-bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] sm:text-sm"
                }
              >
                <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{lang === "Hindi" ? "Hindi (हिंदी)" : "English"}</span>
              </button>
            );
          })}
        </div>

        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          <ShoppingBag aria-hidden="true" className="h-4 w-4" />
          <span>
            {isSubmitting
              ? "Opening 180 Pay…"
              : submitLabel ??
                `Buy Now — ₹${bundle.priceInr.toLocaleString("en-IN")} (${values.preferredLanguage})`}
          </span>
        </Button>

        <p className="text-center text-xs font-medium text-[var(--color-ink-secondary)]">
          You will receive your ebooks on your email.
        </p>
      </form>

      {prelaunchSubmission ? (
        <div className="mt-4 space-y-3 border-t border-[var(--color-border-subtle)] pt-4">
          <Alert tone="info" title="Pre-Launch Order Intent Saved">
            <p className="text-xs leading-relaxed">
              <MailCheck aria-hidden="true" className="mr-1 inline h-4 w-4" />
              <strong>{prelaunchSubmission.name}</strong> ({prelaunchSubmission.phone} •{" "}
              {prelaunchSubmission.email}) — <strong>{bundle.shortLabel}</strong> in{" "}
              <strong>{prelaunchSubmission.language}</strong>.
            </p>
            <p className="mt-1.5 text-xs">{prelaunchSubmission.crmMessage}</p>
            <p className="mt-1.5 text-xs font-medium">
              {prelaunchSubmission.checkoutNotice}
            </p>
          </Alert>
          <ButtonLink href="/library" variant="secondary" size="sm" fullWidth>
            Browse Interactive Library Catalog
          </ButtonLink>
        </div>
      ) : null}
    </div>
  );

  if (compact) {
    return formContent;
  }

  return (
    <Card tone="default" className="border-[var(--color-border-control)]/40">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge
            tone={liveCheckoutEnabled ? "success" : "gold"}
            icon={<Lock className="h-3 w-3" />}
          >
            {liveCheckoutEnabled
              ? "180 Pay • Instant Checkout"
              : "180 Pay • Checkout Preview"}
          </Badge>
          <div className="flex items-baseline gap-2">
            {bundle.originalPriceInr ? (
              <span className="text-sm font-semibold tabular-nums text-[var(--color-ink-secondary)] line-through">
                ₹{bundle.originalPriceInr.toLocaleString("en-IN")}
              </span>
            ) : null}
            <span className="font-serif text-2xl font-bold tabular-nums text-[var(--color-brand-primary)]">
              ₹{bundle.priceInr.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
        <h2 className="pt-2 font-serif text-xl font-semibold text-[var(--color-ink-primary)]">
          Order Details
        </h2>
      </CardHeader>

      <CardBody>{formContent}</CardBody>
    </Card>
  );
}
