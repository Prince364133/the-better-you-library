import { NextResponse } from "next/server";
import { createOneEightyCheckoutSession } from "@/lib/one-eighty-pay";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: {
    tierId?: string;
    customerName?: string;
    customerPhone?: string;
    customerEmail?: string;
    preferredLanguage?: string;
    returnUrl?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const result = await createOneEightyCheckoutSession({
    tierId: String(body?.tierId ?? ""),
    customerName:
      typeof body?.customerName === "string" ? body.customerName : undefined,
    customerPhone:
      typeof body?.customerPhone === "string" ? body.customerPhone : undefined,
    customerEmail:
      typeof body?.customerEmail === "string" ? body.customerEmail : undefined,
    preferredLanguage:
      typeof body?.preferredLanguage === "string"
        ? body.preferredLanguage
        : "English",
    returnUrl: String(body?.returnUrl ?? "/checkout/success"),
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status },
    );
  }

  return NextResponse.json(
    { ok: true, sessionId: result.sessionId },
    { status: 201 },
  );
}
