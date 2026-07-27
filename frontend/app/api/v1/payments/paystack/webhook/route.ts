import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/services/db";
import Payment from "@/models/Payment";
import Order from "@/models/Order";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.event === "charge.success") {
      const reference = body.data.reference;

      await dbConnect();

      const payment = await Payment.findOneAndUpdate(
        { paystackReference: reference },
        { status: "completed" }
      );

      if (payment) {
        await Order.findByIdAndUpdate(payment.orderId, { paymentStatus: "completed" });
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}
