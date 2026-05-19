import dbConnect from "@/services/db";
import AnimalListing from "@/models/AnimalListing";
import User from "@/models/User";

export async function getAnimals({
  search,
  category,
  minPrice,
  maxPrice,
  breed,
  location,
  minWeight,
  maxWeight,
  sort = "newest",
  page = 1,
  limit = 12,
  status = "available",
}: {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  breed?: string;
  location?: string;
  minWeight?: number;
  maxWeight?: number;
  sort?: string;
  page?: number;
  limit?: number;
  status?: string;
}) {
  await dbConnect();

  const query: Record<string, unknown> = {};

  if (status) query.status = status;
  if (category) query.category = category;
  if (breed) query.breed = { $regex: breed, $options: "i" };
  if (location) query.location = { $regex: location, $options: "i" };
  if (minPrice || maxPrice) {
    const priceFilter: Record<string, number> = {};
    if (minPrice) priceFilter.$gte = minPrice;
    if (maxPrice) priceFilter.$lte = maxPrice;
    query.price = priceFilter;
  }
  if (minWeight || maxWeight) {
    const weightFilter: Record<string, number> = {};
    if (minWeight) weightFilter.$gte = minWeight;
    if (maxWeight) weightFilter.$lte = maxWeight;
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

  return {
    animals: JSON.parse(JSON.stringify(animals)),
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getAnimalById(id: string) {
  await dbConnect();
  const animal = await AnimalListing.findById(id).lean();
  if (!animal) return null;
  return JSON.parse(JSON.stringify(animal));
}

export async function getFeaturedAnimals() {
  await dbConnect();
  const animals = await AnimalListing.find({ isFeatured: true, status: "available" })
    .sort({ createdAt: -1 })
    .limit(8)
    .lean();
  return JSON.parse(JSON.stringify(animals));
}

export async function getFarmerAnimals(farmerId: string) {
  await dbConnect();
  const animals = await AnimalListing.find({ farmerId })
    .sort({ createdAt: -1 })
    .lean();
  return JSON.parse(JSON.stringify(animals));
}

export async function getSimilarAnimals(animalId: string, category: string) {
  await dbConnect();
  const animals = await AnimalListing.find({
    _id: { $ne: animalId },
    category,
    status: "available",
  })
    .sort({ createdAt: -1 })
    .limit(4)
    .lean();
  return JSON.parse(JSON.stringify(animals));
}
