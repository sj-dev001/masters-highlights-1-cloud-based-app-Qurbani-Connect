import { z } from "zod";

export const farmerProfileSchema = z.object({
  farmName: z.string().min(2, "Farm name is required").max(100),
  farmDescription: z.string().min(10).max(2000).optional(),
  farmLocation: z.string().min(2, "Location is required"),
  farmSize: z.string().optional(),
  yearsInBusiness: z.coerce.number().min(0).optional(),
  phone: z.string().min(10, "Valid phone number is required"),
  website: z.string().url().optional().or(z.literal("")),
});

export type FarmerProfileInput = z.infer<typeof farmerProfileSchema>;
