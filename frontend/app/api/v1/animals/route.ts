import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/services/db";
import AnimalListing from "@/models/AnimalListing";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const breed = searchParams.get("breed");
    const location = searchParams.get("location");
    const minWeight = searchParams.get("minWeight");
    const maxWeight = searchParams.get("maxWeight");
    const sort = searchParams.get("sort") || "newest";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const status = searchParams.get("status") || "available";

    const query: Record<string, unknown> = {};
    if (status) query.status = status;
    if (category) query.category = category;
    if (breed) query.breed = { $regex: breed, $options: "i" };
    if (location) query.location = { $regex: location, $options: "i" };
    if (minPrice || maxPrice) {
      const priceFilter: Record<string, number> = {};
      if (minPrice) priceFilter.$gte = parseFloat(minPrice);
      if (maxPrice) priceFilter.$lte = parseFloat(maxPrice);
      query.price = priceFilter;
    }
    if (minWeight || maxWeight) {
      const weightFilter: Record<string, number> = {};
      if (minWeight) weightFilter.$gte = parseFloat(minWeight);
      if (maxWeight) weightFilter.$lte = parseFloat(maxWeight);
      query.weight = weightFilter;
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { breed: { $regex: search, $options: "i" } },
      ];
    }

    let sortQuery = {};
    switch (sort) {
      case "price_asc": sortQuery = { price: 1 }; break;
      case "price_desc": sortQuery = { price: -1 }; break;
      case "weight_asc": sortQuery = { weight: 1 }; break;
      case "weight_desc": sortQuery = { weight: -1 }; break;
      default: sortQuery = { createdAt: -1 };
    }

    const skip = (page - 1) * limit;
    const [animals, total] = await Promise.all([
      AnimalListing.find(query).sort(sortQuery).skip(skip).limit(limit).lean(),
      AnimalListing.countDocuments(query),
    ]);

    return NextResponse.json({
      animals,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Error fetching animals:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
