import { z } from "zod";

export const animalListingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  description: z.string().min(10, "Description must be at least 10 characters").max(2000),
  category: z.enum(["goat", "cow", "camel", "sheep"]),
  breed: z.string().min(2, "Breed is required"),
  weight: z.coerce.number().positive("Weight must be positive"),
  age: z.coerce.number().positive("Age must be positive").max(50),
  price: z.coerce.number().positive("Price must be positive"),
  currency: z.string().default("KES"),
  healthCondition: z.string().min(2, "Health condition is required"),
  vaccinationStatus: z.string().min(2, "Vaccination status is required"),
  location: z.string().min(2, "Location is required"),
  images: z.array(z.string()).min(1, "At least one image is required").max(10),
  videos: z.array(z.string()).optional(),
  isFeatured: z.boolean().optional(),
});

export type AnimalListingInput = z.infer<typeof animalListingSchema>;
