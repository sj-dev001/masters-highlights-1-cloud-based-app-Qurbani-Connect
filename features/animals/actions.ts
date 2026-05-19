"use server";

import { auth } from "@clerk/nextjs/server";
import dbConnect from "@/services/db";
import AnimalListing from "@/models/AnimalListing";
import { revalidatePath } from "next/cache";
import { animalListingSchema } from "@/validations/animal";

export async function createAnimalListing(formData: FormData) {
  const { userId } = await auth();
  if (!userId) throw new Error("Not authenticated");

  await dbConnect();

  const data = {
    name: formData.get("name"),
    description: formData.get("description"),
    category: formData.get("category"),
    breed: formData.get("breed"),
    weight: formData.get("weight"),
    age: formData.get("age"),
    price: formData.get("price"),
    healthCondition: formData.get("healthCondition"),
    vaccinationStatus: formData.get("vaccinationStatus"),
    location: formData.get("location"),
    images: JSON.parse(formData.get("images") as string || "[]"),
    videos: JSON.parse(formData.get("videos") as string || "[]"),
    isFeatured: formData.get("isFeatured") === "true",
  };

  const validated = animalListingSchema.parse(data);

  const listing = await AnimalListing.create({
    ...validated,
    farmerId: userId,
  });

  revalidatePath("/dashboard/farmer/listings");
  revalidatePath("/marketplace");
  return JSON.parse(JSON.stringify(listing));
}

export async function updateAnimalListing(id: string, formData: FormData) {
  const { userId } = await auth();
  if (!userId) throw new Error("Not authenticated");

  await dbConnect();

  const listing = await AnimalListing.findById(id);
  if (!listing || listing.farmerId !== userId) {
    throw new Error("Not authorized");
  }

  const data = {
    name: formData.get("name"),
    description: formData.get("description"),
    category: formData.get("category"),
    breed: formData.get("breed"),
    weight: formData.get("weight"),
    age: formData.get("age"),
    price: formData.get("price"),
    healthCondition: formData.get("healthCondition"),
    vaccinationStatus: formData.get("vaccinationStatus"),
    location: formData.get("location"),
    images: JSON.parse(formData.get("images") as string || "[]"),
    videos: JSON.parse(formData.get("videos") as string || "[]"),
    isFeatured: formData.get("isFeatured") === "true",
  };

  const validated = animalListingSchema.parse(data);
  const updated = await AnimalListing.findByIdAndUpdate(id, validated, { new: true });

  revalidatePath("/dashboard/farmer/listings");
  revalidatePath("/marketplace");
  return JSON.parse(JSON.stringify(updated));
}

export async function deleteAnimalListing(id: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Not authenticated");

  await dbConnect();
  const listing = await AnimalListing.findById(id);
  if (!listing || listing.farmerId !== userId) {
    throw new Error("Not authorized");
  }

  await AnimalListing.findByIdAndDelete(id);
  revalidatePath("/dashboard/farmer/listings");
  revalidatePath("/marketplace");
}
