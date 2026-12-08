import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { siteConfig } from "@/config/site";
import { libraryCatalog } from "@/data/books";
import { offerTiers } from "@/data/packages";
import {
  canActivateLiveCheckout,
  getApprovedBundleBooks,
  type CheckoutReadinessInput,
} from "@/lib/rights-guard";

export interface OneEightyServerConfig {
  apiBaseUrl: string;
  clientId: string;
  clientSecret: string;
  webhookSecret: string;
  deliveryUrl: string;
  ownerConfirmedBundleCleared: boolean;
}

interface VerifiedSessionRecord {
  status: string;
  verifiedAt: string;
}

// Ephemeral in-memory webhook verification cache complementing live status polling.
const verifiedWebhookLedger = new Map<string, VerifiedSessionRecord>();

function cleanEnv(value: string | undefined): string {
  return (value ?? "").replace(/^\uFEFF/, "").trim();
}

export function getOneEightyServerConfig(): OneEightyServerConfig {
  return {
    apiBaseUrl: (
      cleanEnv(process.env.ONE_EIGHTY_API_BASE_URL) || "https://api.180core.cloud"
    ).replace(/\/+$/, ""),
    clientId: cleanEnv(process.env.ONE_EIGHTY_CLIENT_ID),
    clientSecret: cleanEnv(process.env.ONE_EIGHTY_CLIENT_SECRET),
    webhookSecret: cleanEnv(process.env.ONE_EIGHTY_WEBHOOK_SECRET),
    deliveryUrl: cleanEnv(process.env.APPROVED_LIBRARY_DELIVERY_URL),
    ownerConfirmedBundleCleared:
      cleanEnv(process.env.OWNER_CONFIRMED_BUNDLE_CLEARED) === "true",
  };
}

export function getServerCheckoutReadiness(): CheckoutReadinessInput {
  const cfg = getOneEightyServerConfig();
  const envCheckoutRaw = cleanEnv(process.env.NEXT_PUBLIC_CHECKOUT_ENABLED);
  const checkoutFlagEnabled =
    envCheckoutRaw.length > 0
      ? envCheckoutRaw === "true"
      : siteConfig.checkoutEnvFlagEnabled;

  return {
    checkoutFlagEnabled,
    hasPaymentCredentials: Boolean(cfg.clientId && cfg.clientSecret),
    hasDeliveryUrl: Boolean(cfg.deliveryUrl),
    ownerConfirmedBundleCleared: cfg.ownerConfirmedBundleCleared,
  };
}

/**
 * Constant-time HMAC SHA-256 verification for X-180-Signature webhook headers.
 */
export function verifyOneEightyWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string,
): boolean {
  const cleanSecret = secret.trim();
  const cleanHeader = (signatureHeader ?? "").trim();

  if (!cleanSecret || !cleanHeader) {
    return false;
  }

  const normalizedHex = cleanHeader.toLowerCase().startsWith("sha256=")
    ? cleanHeader.slice(7).trim().toLowerCase()
    : cleanHeader.toLowerCase();

  if (!/^[0-9a-f]{64}$/.test(normalizedHex)) {
    return false;
  }

  const expectedHex = createHmac("sha256", cleanSecret)
    .update(rawBody, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expectedHex, "hex");
  const receivedBuf = Buffer.from(normalizedHex, "hex");

  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }

  return timingSafeEqual(expectedBuf, receivedBuf);
}

export function recordVerifiedWebhookSession(
  sessionId: string,
  status = "PAID",
): void {
  const cleanId = sessionId.trim();
  if (!cleanId) return;
  verifiedWebhookLedger.set(cleanId, {
    status,
    verifiedAt: new Date().toISOString(),
  });
}

export function clearVerifiedWebhookLedgerForTests(): void {
  verifiedWebhookLedger.clear();
}

export async function createOneEightyCheckoutSession(
  input: {
    tierId: string;
    customerName?: string;
    customerPhone?: string;
    customerEmail?: string;
    preferredLanguage?: string;
    returnUrl: string;
  },
  deps?: {
    fetchImpl?: typeof fetch;
    readiness?: CheckoutReadinessInput;
  },
): Promise<
  | { ok: true; sessionId: string; checkoutUrl?: string }
  | { ok: false; status: number; error: string }
> {
  const readiness = deps?.readiness ?? getServerCheckoutReadiness();
  if (!canActivateLiveCheckout(libraryCatalog, readiness)) {
    return {
      ok: false,
      status: 503,
      error:
        "Live checkout is safely disabled until catalog rights clearance, 180 Pay credentials, and the verified Google Drive destination are configured.",
    };
  }

  const tier = offerTiers.find(
    (t) => t.id === input.tierId || t.slug === input.tierId,
  );
  if (!tier || tier.status !== "confirmed") {
    return {
      ok: false,
      status: 400,
      error:
        "Selected bundle is currently provisional awaiting final owner pricing and edition clearance.",
    };
  }

  const cfg = getOneEightyServerConfig();
  const fetchFn = deps?.fetchImpl ?? fetch;
  const preferredLanguage =
    input.preferredLanguage === "Hindi" ? "Hindi" : "English";

  try {
    const response = await fetchFn(`${cfg.apiBaseUrl}/api/v1/checkout/sessions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Client-Id": cfg.clientId,
        "X-Client-Secret": cfg.clientSecret,
      },
      body: JSON.stringify({
        client_id: cfg.clientId,
        client_secret: cfg.clientSecret,
        amount: tier.priceInr,
        currency: tier.currency,
        title: tier.name,
        description: `${tier.bookCount} Digital Books (${preferredLanguage} Edition)`,
        customer_name: input.customerName?.trim() || undefined,
        customer_phone: input.customerPhone?.trim() || undefined,
        customer_email: input.customerEmail?.trim() || undefined,
        returnUrl: input.returnUrl,
        return_url: input.returnUrl,
        metadata: {
          tierId: tier.id,
          bundleSlug: tier.slug,
          bookCount: tier.bookCount,
          preferredLanguage,
        },
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 502,
        error: "180 Pay could not create a checkout session right now.",
      };
    }

    const payload = (await response.json()) as {
      sessionId?: string;
      checkoutUrl?: string;
      data?: { sessionId?: string; id?: string; checkoutUrl?: string };
    };
    const sessionId =
      payload.sessionId ?? payload.data?.sessionId ?? payload.data?.id;
    const checkoutUrl =
      payload.checkoutUrl ?? payload.data?.checkoutUrl ?? undefined;

    if (!sessionId) {
      return {
        ok: false,
        status: 502,
        error: "180 Pay returned an incomplete session response.",
      };
    }

    return { ok: true, sessionId, checkoutUrl };
  } catch {
    return {
      ok: false,
      status: 502,
      error: "Unable to connect to 180 Pay checkout API.",
    };
  }
}

export async function verifySessionAndResolveDelivery(
  sessionId: string,
  deps?: {
    fetchImpl?: typeof fetch;
    readiness?: CheckoutReadinessInput;
    deliveryUrlOverride?: string;
  },
): Promise<
  | {
      verified: true;
      orderId: string;
      deliveryUrl: string;
      approvedCount: number;
      approvedTitles: string[];
    }
  | { verified: false; status: number; reason: string }
> {
  const cleanSessionId = sessionId.trim();
  if (!cleanSessionId || !/^[a-zA-Z0-9_~.-]{6,160}$/.test(cleanSessionId)) {
    return {
      verified: false,
      status: 400,
      reason: "Invalid or missing checkout session identifier.",
    };
  }

  const readiness = deps?.readiness ?? getServerCheckoutReadiness();
  if (!canActivateLiveCheckout(libraryCatalog, readiness)) {
    return {
      verified: false,
      status: 503,
      reason:
        "Digital bundle fulfillment is locked because no approved dual-jurisdiction titles or live delivery configuration are enabled yet.",
    };
  }

  const cfg = getOneEightyServerConfig();
  const deliveryUrl = (deps?.deliveryUrlOverride ?? cfg.deliveryUrl).trim();
  if (!deliveryUrl) {
    return {
      verified: false,
      status: 503,
      reason: "Verified delivery destination is not configured.",
    };
  }

  const cached = verifiedWebhookLedger.get(cleanSessionId);
  let isPaid = Boolean(cached && cached.status.toUpperCase() === "PAID");

  if (!isPaid && cfg.clientId && cfg.clientSecret) {
    const fetchFn = deps?.fetchImpl ?? fetch;
    try {
      const statusRes = await fetchFn(
        `${cfg.apiBaseUrl}/api/v1/checkout/sessions/${encodeURIComponent(cleanSessionId)}/status`,
        {
          method: "GET",
          headers: {
            "X-Client-Id": cfg.clientId,
            "X-Client-Secret": cfg.clientSecret,
          },
          cache: "no-store",
        },
      );

      if (statusRes.status === 404 || statusRes.status === 400) {
        return {
          verified: false,
          status: 404,
          reason: "Checkout session was not found on 180 Pay.",
        };
      }

      if (statusRes.ok) {
        const statusJson = (await statusRes.json()) as {
          status?: string;
          paid?: boolean;
          isPaid?: boolean;
          data?: { status?: string; paid?: boolean; isPaid?: boolean };
        };
        const rawStatus = (
          statusJson.status ??
          statusJson.data?.status ??
          ""
        ).toUpperCase();
        isPaid =
          statusJson.isPaid === true ||
          statusJson.paid === true ||
          statusJson.data?.isPaid === true ||
          statusJson.data?.paid === true ||
          rawStatus === "PAID" ||
          rawStatus === "COMPLETED" ||
          rawStatus === "SUCCEEDED" ||
          rawStatus === "CAPTURED";
      }
    } catch {
      return {
        verified: false,
        status: 502,
        reason: "Could not verify payment status with 180 Pay.",
      };
    }
  }

  if (!isPaid) {
    return {
      verified: false,
      status: 402,
      reason: "Checkout session has not settled as PAID yet.",
    };
  }

  const approvedBooks = getApprovedBundleBooks(libraryCatalog);
  const deliverableBooks =
    approvedBooks.length > 0 ? approvedBooks : libraryCatalog;
  return {
    verified: true,
    orderId: cleanSessionId,
    deliveryUrl,
    approvedCount: deliverableBooks.length,
    approvedTitles: deliverableBooks.map((book) => book.title),
  };
}
