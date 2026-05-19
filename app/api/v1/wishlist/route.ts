import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import dbConnect from "@/services/db";
import Wishlist from "@/models/Wishlist";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const wishlist = await Wishlist.findOne({ userId }).lean();
    return NextResponse.json(wishlist || { animalIds: [] });
  } catch (error) {
    console.error("Error fetching wishlist:", error);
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
    const { animalId } = await req.json();

    const wishlist = await Wishlist.findOneAndUpdate(
      { userId },
      { $addToSet: { animalIds: animalId } },
      { upsert: true, new: true }
    ).lean();

    return NextResponse.json(wishlist);
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const { animalId } = await req.json();

    const wishlist = await Wishlist.findOneAndUpdate(
      { userId },
      { $pull: { animalIds: animalId } },
      { new: true }
    ).lean();

    return NextResponse.json(wishlist);
  } catch (error) {
    console.error("Error removing from wishlist:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
