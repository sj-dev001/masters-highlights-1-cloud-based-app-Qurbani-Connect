import { z } from "zod";

export const deliveryRequestSchema = z.object({
  orderId: z.string().min(1),
  pickupAddress: z.string().min(5, "Pickup address is required"),
  deliveryAddress: z.string().min(5, "Delivery address is required"),
  notes: z.string().optional(),
});

export type DeliveryRequestInput = z.infer<typeof deliveryRequestSchema>;
