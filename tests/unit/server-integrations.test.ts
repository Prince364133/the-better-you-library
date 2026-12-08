import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET as deliveryGetHandler } from "@/app/api/delivery/route";
import { POST as checkoutSessionPostHandler } from "@/app/api/checkout/session/route";
import { POST as leadsPostHandler } from "@/app/api/leads/route";
import { POST as webhookPostHandler } from "@/app/api/webhooks/180/route";
import {
  clearVerifiedWebhookLedgerForTests,
  createOneEightyCheckoutSession,
  verifyOneEightyWebhookSignature,
  verifySessionAndResolveDelivery,
} from "@/lib/one-eighty-pay";
import {
  mapValuesToFormFields,
  submitToTrafficDirector,
  type TrafficDirectorField,
} from "@/lib/traffic-director";

const sampleTrafficDirectorFields: TrafficDirectorField[] = [
  {
    id: "field-name",
    label: "Full Name",
    type: "TEXT",
    required: true,
    mapping: "name",
  },
  {
    id: "field-email",
    label: "Work Email",
    type: "EMAIL",
    required: true,
    mapping: "email",
  },
  {
    id: "field-phone",
    label: "Phone Number",
    type: "PHONE",
    required: true,
    mapping: "phone",
  },
  {
    id: "field-company",
    label: "Company Name",
    type: "TEXT",
    required: false,
    mapping: "company",
  },
  {
    id: "field-details",
    label: "Project Details / Inquiry",
    type: "TEXTAREA",
    required: false,
    mapping: null,
  },
];

describe("Server integrations: 180 Traffic Director & 180 Pay boundaries", () => {
  beforeEach(() => {
    clearVerifiedWebhookLedgerForTests();
    vi.stubEnv("NEXT_PUBLIC_CHECKOUT_ENABLED", "");
    vi.stubEnv("OWNER_CONFIRMED_BUNDLE_CLEARED", "");
    vi.stubEnv("ONE_EIGHTY_CLIENT_ID", "");
    vi.stubEnv("ONE_EIGHTY_CLIENT_SECRET", "");
    vi.stubEnv("ONE_EIGHTY_WEBHOOK_SECRET", "");
    vi.stubEnv("APPROVED_LIBRARY_DELIVERY_URL", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("maps form fields cleanly and flags required CRM phone without fabricating digits", async () => {
    const missingPhoneMap = mapValuesToFormFields(sampleTrafficDirectorFields, {
      fullName: "Alex Reader",
      email: "alex@example.com",
      phone: "",
      subjectReason: "launch-updates",
      subjectLabel: "Launch Updates",
      message: "Please notify me when cleared books open.",
    });

    expect(missingPhoneMap.missingRequiredPhone).toBe(true);
    expect(missingPhoneMap.values["field-phone"]).toBeUndefined();

    const mockFetchPhoneRequired = vi.fn(async () =>
      new Response(
        JSON.stringify({
          success: true,
          data: { form: { fields: sampleTrafficDirectorFields } },
        }),
        { status: 200 },
      ),
    );

    const blockedResult = await submitToTrafficDirector(
      {
        fullName: "Alex Reader",
        email: "alex@example.com",
        subjectReason: "launch-updates",
        subjectLabel: "Launch Updates",
        message: "Notify me when live.",
      },
      { fetchImpl: mockFetchPhoneRequired as unknown as typeof fetch, slug: "s5nzh2c2zy" },
    );

    expect(blockedResult.synced).toBe(false);
    expect(blockedResult.upstreamPhoneRequired).toBe(true);
    expect(mockFetchPhoneRequired).toHaveBeenCalledTimes(1);

    const optionalPhoneFields = sampleTrafficDirectorFields.map((f) =>
      f.type === "PHONE" ? { ...f, required: false } : f,
    );

    const mockFetchSuccess = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: true,
            data: { form: { fields: optionalPhoneFields } },
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: true,
            data: { submissionId: "sub_12345" },
          }),
          { status: 201 },
        ),
      );

    const okResult = await submitToTrafficDirector(
      {
        fullName: "Alex Reader",
        email: "alex@example.com",
        subjectReason: "launch-updates",
        subjectLabel: "Launch Updates",
        message: "Notify me when live.",
        pageSource: "/contact",
      },
      { fetchImpl: mockFetchSuccess as unknown as typeof fetch, slug: "s5nzh2c2zy" },
    );

    expect(okResult.synced).toBe(true);
    expect(okResult.submissionId).toBe("sub_12345");
    expect(mockFetchSuccess).toHaveBeenCalledTimes(2);
  });

  it("verifies X-180-Signature HMAC SHA-256 securely in constant time", () => {
    const secret = "test_signing_secret";
    const body = JSON.stringify({ event: "session.paid", sessionId: "sess_abc" });
    const digest = createHmac("sha256", secret).update(body, "utf8").digest("hex");

    expect(verifyOneEightyWebhookSignature(body, digest, secret)).toBe(true);
    expect(verifyOneEightyWebhookSignature(body, `sha256=${digest}`, secret)).toBe(
      true,
    );
    expect(verifyOneEightyWebhookSignature(`${body} `, digest, secret)).toBe(
      false,
    );
    expect(verifyOneEightyWebhookSignature(body, "not-valid-hex", secret)).toBe(
      false,
    );
    expect(verifyOneEightyWebhookSignature(body, null, secret)).toBe(false);
    expect(verifyOneEightyWebhookSignature(body, digest, "")).toBe(false);
  });

  it("fails closed on checkout session creation and Drive delivery verification", async () => {
    const sessionRes = await createOneEightyCheckoutSession({
      tierId: "complete-33",
      customerName: "Priya",
      customerPhone: "+919876543210",
      customerEmail: "priya@example.com",
      preferredLanguage: "Hindi",
      returnUrl: "http://localhost:3000/checkout/success",
    });
    expect(sessionRes.ok).toBe(false);
    if (!sessionRes.ok) {
      expect(sessionRes.status).toBe(503);
    }

    const deliveryRes = await verifySessionAndResolveDelivery("sess_sandbox_YqPelHJk~QP59ZOf", {
      readiness: {
        checkoutFlagEnabled: true,
        hasPaymentCredentials: true,
        hasDeliveryUrl: true,
      },
      deliveryUrlOverride: "https://drive.google.com/drive/folders/test",
    });

    // Validates tilde session format (never 400) while strictly blocking unapproved rights (503)
    expect(deliveryRes.verified).toBe(false);
    if (!deliveryRes.verified) {
      expect(deliveryRes.status).toBe(503);
    }
  });

  it("enforces Route Handler boundaries on /api/leads, /api/checkout/session, /api/webhooks/180, and /api/delivery", async () => {
    const badLeads = await leadsPostHandler(
      new Request("http://localhost/api/leads", {
        method: "POST",
        body: JSON.stringify({ fullName: "A", email: "bad" }),
      }),
    );
    expect(badLeads.status).toBe(400);

    const checkoutBlocked = await checkoutSessionPostHandler(
      new Request("http://localhost/api/checkout/session", {
        method: "POST",
        body: JSON.stringify({ tierId: "complete-33", preferredLanguage: "Hindi" }),
      }),
    );
    expect(checkoutBlocked.status).toBe(503);

    const webhookBlocked = await webhookPostHandler(
      new Request("http://localhost/api/webhooks/180", {
        method: "POST",
        body: "{}",
      }),
    );
    expect(webhookBlocked.status).toBe(503);

    const deliveryMissingParam = await deliveryGetHandler(
      new Request("http://localhost/api/delivery"),
    );
    expect(deliveryMissingParam.status).toBe(400);

    const deliveryUnapproved = await deliveryGetHandler(
      new Request("http://localhost/api/delivery?session_id=sess_1234567"),
    );
    expect(deliveryUnapproved.status).toBe(503);
    const deliveryJson = (await deliveryUnapproved.json()) as {
      deliveryUrl?: string;
    };
    expect(deliveryJson.deliveryUrl).toBeUndefined();
  });

  it("creates real 180 Pay sessions and verifies isPaid/CAPTURED delivery responses when live checkout is confirmed", async () => {
    vi.stubEnv("NEXT_PUBLIC_CHECKOUT_ENABLED", "true");
    vi.stubEnv("OWNER_CONFIRMED_BUNDLE_CLEARED", "true");
    vi.stubEnv("ONE_EIGHTY_CLIENT_ID", "180_client_test");
    vi.stubEnv("ONE_EIGHTY_CLIENT_SECRET", "180_secret_test");
    vi.stubEnv(
      "APPROVED_LIBRARY_DELIVERY_URL",
      "https://drive.google.com/drive/folders/verified-test",
    );

    const mockCreateFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          success: true,
          sessionId: "a825cb33-2f4b-4b5f-8ecc-fc9499bef322",
          checkoutUrl:
            "https://pay.vaishora.com/checkout/a825cb33-2f4b-4b5f-8ecc-fc9499bef322",
        }),
        { status: 200 },
      ),
    );

    const created = await createOneEightyCheckoutSession(
      {
        tierId: "complete-33",
        customerName: "Priya Nair",
        customerPhone: "+919876543210",
        customerEmail: "priya@example.com",
        preferredLanguage: "Hindi",
        returnUrl: "https://the-better-you-library.vercel.app/checkout/success",
      },
      { fetchImpl: mockCreateFetch as unknown as typeof fetch },
    );

    expect(created.ok).toBe(true);
    if (created.ok) {
      expect(created.sessionId).toBe("a825cb33-2f4b-4b5f-8ecc-fc9499bef322");
      expect(created.checkoutUrl).toContain("pay.vaishora.com/checkout/");
    }

    const mockPendingFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({ success: true, status: "PENDING", isPaid: false }),
        { status: 200 },
      ),
    );
    const pendingDelivery = await verifySessionAndResolveDelivery(
      "a825cb33-2f4b-4b5f-8ecc-fc9499bef322",
      { fetchImpl: mockPendingFetch as unknown as typeof fetch },
    );
    expect(pendingDelivery.verified).toBe(false);
    if (!pendingDelivery.verified) {
      expect(pendingDelivery.status).toBe(402);
    }

    const mockNotFoundFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({ success: false, error: "Checkout session not found" }),
        { status: 404 },
      ),
    );
    const missingDelivery = await verifySessionAndResolveDelivery(
      "cs_fake_12345678",
      { fetchImpl: mockNotFoundFetch as unknown as typeof fetch },
    );
    expect(missingDelivery.verified).toBe(false);
    if (!missingDelivery.verified) {
      expect(missingDelivery.status).toBe(404);
    }

    const mockCapturedFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({ success: true, status: "CAPTURED", isPaid: true }),
        { status: 200 },
      ),
    );
    const paidDelivery = await verifySessionAndResolveDelivery(
      "a825cb33-2f4b-4b5f-8ecc-fc9499bef322",
      { fetchImpl: mockCapturedFetch as unknown as typeof fetch },
    );
    expect(paidDelivery.verified).toBe(true);
    if (paidDelivery.verified) {
      expect(paidDelivery.orderId).toBe(
        "a825cb33-2f4b-4b5f-8ecc-fc9499bef322",
      );
      expect(paidDelivery.deliveryUrl).toBe(
        "https://drive.google.com/drive/folders/verified-test",
      );
      expect(paidDelivery.approvedCount).toBe(33);
    }
  });
});
