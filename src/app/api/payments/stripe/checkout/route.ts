import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { planCode, priceUsd } = await request.json();

    // Stripe Checkout Session Architecture
    const sessionId = `cs_stripe_${Date.now()}`;
    const checkoutUrl = `/subscription?session_id=${sessionId}&success=true`;

    return NextResponse.json({
      sessionId,
      url: checkoutUrl
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
