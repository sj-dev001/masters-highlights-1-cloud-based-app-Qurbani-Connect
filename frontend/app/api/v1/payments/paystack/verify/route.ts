import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/services/db";
import Payment from "@/models/Payment";
import Order from "@/models/Order";
import { verifyPaystackPayment } from "@/services/paystack";

export async function POST(req: NextRequest) {
  try {
    const { reference } = await req.json();

    if (!reference) {
      return NextResponse.json({ error: "Missing reference" }, { status: 400 });
    }

    const result = await verifyPaystackPayment(reference);

    if (result.data.status === "success") {
      await dbConnect();

      await Payment.findOneAndUpdate(
        { paystackReference: reference },
        { status: "completed" }
      );

      const payment = await Payment.findOne({ paystackReference: reference });
      if (payment) {
        await Order.findByIdAndUpdate(payment.orderId, { paymentStatus: "completed" });
      }

      return NextResponse.json({ verified: true, data: result.data });
    }

    await Payment.findOneAndUpdate(
      { paystackReference: reference },
      { status: "failed" }
    );

    return NextResponse.json({ verified: false, status: result.data.status });
  } catch (error) {
    console.error("Paystack verify error:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
