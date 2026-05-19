import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import dbConnect from "@/services/db";
import Delivery from "@/models/Delivery";

export async function GET(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role") || "buyer";

    let query: Record<string, unknown> = {};
    if (role === "transporter") query.transporterId = userId;
    else if (role === "farmer") query.farmerId = userId;
    else query.buyerId = userId;

    const deliveries = await Delivery.find(query).sort({ createdAt: -1 }).lean();
    return NextResponse.json(deliveries);
  } catch (error) {
    console.error("Error fetching deliveries:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const body = await req.json();
    const delivery = await Delivery.create({ ...body, buyerId: userId });
    return NextResponse.json(delivery, { status: 201 });
  } catch (error) {
    console.error("Error creating delivery:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
