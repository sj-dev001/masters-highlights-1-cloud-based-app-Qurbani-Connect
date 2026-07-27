import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/services/db";
import AnimalListing from "@/models/AnimalListing";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await dbConnect();
    const animal = await AnimalListing.findById(id).lean();
    if (!animal) {
      return NextResponse.json({ error: "Animal not found" }, { status: 404 });
    }
    return NextResponse.json(animal);
  } catch (error) {
    console.error("Error fetching animal:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await dbConnect();
    const body = await req.json();
    const animal = await AnimalListing.findByIdAndUpdate(id, body, { new: true }).lean();
    if (!animal) {
      return NextResponse.json({ error: "Animal not found" }, { status: 404 });
    }
    return NextResponse.json(animal);
  } catch (error) {
    console.error("Error updating animal:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await dbConnect();
    const animal = await AnimalListing.findByIdAndDelete(id).lean();
    if (!animal) {
      return NextResponse.json({ error: "Animal not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Animal deleted" });
  } catch (error) {
    console.error("Error deleting animal:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
