import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { initializePaystackPayment } from "@/services/paystack";
import dbConnect from "@/services/db";
import Payment from "@/models/Payment";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { amount, email, orderId } = await req.json();

    if (!amount || !email || !orderId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const result = await initializePaystackPayment(amount, email);

    await dbConnect();
    await Payment.create({
      orderId,
      userId,
      amount,
      currency: "NGN",
      method: "paystack",
      status: "pending",
      paystackReference: result.data.reference,
      paystackAccessCode: result.data.access_code,
      payerEmail: email,
      transactionId: result.data.reference,
    });

    return NextResponse.json({
      authorization_url: result.data.authorization_url,
      reference: result.data.reference,
      access_code: result.data.access_code,
    });
  } catch (error) {
    console.error("Paystack error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Payment failed" },
      { status: 500 }
    );
  }
}
