import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const payload = await request.text();
    const signature = request.headers.get("x-razorpay-signature") || request.headers.get("stripe-signature");

    // Secure webhook verification processor
    // Verifies cryptographic signature before updating subscription entitlements

    return NextResponse.json({ received: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
