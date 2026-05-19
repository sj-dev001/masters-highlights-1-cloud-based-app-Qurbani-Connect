import { z } from "zod";

export const orderSchema = z.object({
  animalIds: z.array(z.string()).min(1, "At least one animal is required"),
  shippingAddress: z.string().min(5, "Shipping address is required"),
  paymentMethod: z.enum(["stripe", "mpesa"]),
  phone: z.string().min(10, "Phone number is required"),
});

export type OrderInput = z.infer<typeof orderSchema>;
