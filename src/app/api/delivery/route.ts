import { NextResponse } from "next/server";
import { verifySessionAndResolveDelivery } from "@/lib/one-eighty-pay";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id") ?? "";

  const resolution = await verifySessionAndResolveDelivery(sessionId);
  if (!resolution.verified) {
    return NextResponse.json(
      { verified: false, error: resolution.reason },
      { status: resolution.status },
    );
  }

  return NextResponse.json(
    {
      verified: true,
      orderId: resolution.orderId,
      deliveryUrl: resolution.deliveryUrl,
      approvedCount: resolution.approvedCount,
      approvedTitles: resolution.approvedTitles,
    },
    { status: 200 },
  );
}
