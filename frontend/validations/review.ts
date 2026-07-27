import { z } from "zod";

export const reviewSchema = z.object({
  animalId: z.string().min(1),
  orderId: z.string().min(1),
  rating: z.coerce.number().min(1, "Rating must be at least 1").max(5, "Rating must be at most 5"),
  comment: z.string().min(3, "Comment is required").max(500),
});

export type ReviewInput = z.infer<typeof reviewSchema>;
