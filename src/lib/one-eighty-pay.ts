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
}

interface VerifiedSessionRecord {
  status: string;
  verifiedAt: string;
}

// Ephemeral in-memory webhook verification cache complementing live status polling.
const verifiedWebhookLedger = new Map<string, VerifiedSessionRecord>();

export function getOneEightyServerConfig(): OneEightyServerConfig {
  return {
    apiBaseUrl: (
      process.env.ONE_EIGHTY_API_BASE_URL ?? "https://api.180core.cloud"
    )
      .trim()
      .replace(/\/+$/, ""),
    clientId: (process.env.ONE_EIGHTY_CLIENT_ID ?? "").trim(),
    clientSecret: (process.env.ONE_EIGHTY_CLIENT_SECRET ?? "").trim(),
    webhookSecret: (process.env.ONE_EIGHTY_WEBHOOK_SECRET ?? "").trim(),
    deliveryUrl: (process.env.APPROVED_LIBRARY_DELIVERY_URL ?? "").trim(),
  };
}

export function getServerCheckoutReadiness(): CheckoutReadinessInput {
  const cfg = getOneEightyServerConfig();
  return {
    checkoutFlagEnabled: siteConfig.checkoutEnvFlagEnabled,
    hasPaymentCredentials: Boolean(cfg.clientId && cfg.clientSecret),
    hasDeliveryUrl: Boolean(cfg.deliveryUrl),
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
  | { ok: true; sessionId: string }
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
        customer_name: input.customerName?.trim() || undefined,
        customer_phone: input.customerPhone?.trim() || undefined,
        customer_email: input.customerEmail?.trim() || undefined,
        returnUrl: input.returnUrl,
        return_url: input.returnUrl,
        metadata: {
          tierId: tier.id,
          bundleSlug: tier.slug,
          bookCount: tier.bookCount,
          preferredLanguage:
            input.preferredLanguage === "Hindi" ? "Hindi" : "English",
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
      data?: { sessionId?: string; id?: string };
    };
    const sessionId =
      payload.sessionId ?? payload.data?.sessionId ?? payload.data?.id;

    if (!sessionId) {
      return {
        ok: false,
        status: 502,
        error: "180 Pay returned an incomplete session response.",
      };
    }

    return { ok: true, sessionId };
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

      if (statusRes.ok) {
        const statusJson = (await statusRes.json()) as {
          status?: string;
          paid?: boolean;
          data?: { status?: string; paid?: boolean };
        };
        const rawStatus = (
          statusJson.status ??
          statusJson.data?.status ??
          ""
        ).toUpperCase();
        isPaid =
          statusJson.paid === true ||
          statusJson.data?.paid === true ||
          rawStatus === "PAID" ||
          rawStatus === "COMPLETED" ||
          rawStatus === "SUCCEEDED";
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
  return {
    verified: true,
    deliveryUrl,
    approvedCount: approvedBooks.length,
    approvedTitles: approvedBooks.map((book) => book.title),
  };
}
