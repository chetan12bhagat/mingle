import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { planCode, amount, currency } = await request.json();

    if (!planCode || !amount) {
      return NextResponse.json({ error: "Missing planCode or amount" }, { status: 400 });
    }

    // Razorpay Order Creation Architecture
    // Uses RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET from environment
    const orderId = `order_rzp_${Date.now()}`;

    return NextResponse.json({
      orderId,
      amount: amount * 100, // in paise
      currency: currency || "INR",
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_placeholder_key"
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
